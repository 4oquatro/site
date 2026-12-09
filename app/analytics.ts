import { useLocalStorage } from '@vueuse/core'
import { watch } from 'vue'
import type { Router } from 'vue-router'
import { homeVersion } from './home'
import { site } from './site'

/**
 * Two counters. Umami runs on the 4o4's own server, sets no cookie and keeps nothing on the device: it counts every visit
 * to the published site. Google Analytics counts only after the visitor says yes, and without VITE_GA_ID it does not
 * exist: no notice, no script.
 * What is counted: pages seen and the clicks that lead to a conversation. Every event carries the page it happened on,
 * so each sector page can be compared with the others, and the version of the home the visitor was given (`home_version`).
 */
const ID = (import.meta.env.VITE_GA_ID as string | undefined) ?? ''
export const analyticsOn = !!ID
/** '' until the visitor answers. Kept on this device. */
export const consent = useLocalStorage<'' | 'yes' | 'no'>('4o4:consent', '')

type Gtag = (...args: unknown[]) => void
let gtag: Gtag | undefined

function load() {
  const layer = ((window as unknown as { dataLayer: unknown[] }).dataLayer ??= [])
  // gtag.js reads the `arguments` object itself, not an array.
  gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments)
  }
  gtag('js', new Date())
  gtag('config', ID, { send_page_view: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`
  document.head.append(script)
}

/**
 * Umami counts the pages by itself, also when the address changes without a load; a jump inside a page (`#contato`) is
 * not another page. The browser's "do not track" is respected, and off the published site (`data-domains`) the script
 * sends nothing.
 */
function loadUmami() {
  const script = document.createElement('script')
  script.defer = true
  script.src = site.umami.script
  script.dataset.websiteId = site.umami.id
  script.dataset.domains = site.umami.domains
  script.dataset.excludeHash = 'true'
  script.dataset.doNotTrack = 'true'
  document.head.append(script)
}

type Details = Record<string, string>

/** To Google Analytics, and only with consent. */
function google(name: string, details: Details) {
  if (consent.value === 'yes') gtag?.('event', name, { home_version: homeVersion.value, ...details })
}

/** Counts one thing that happened: in Umami always, in Google Analytics with consent. */
export function track(name: string, details: Details = {}) {
  ;(window as unknown as { umami?: { track: (name: string, data: Details) => void } }).umami?.track(name, { home_version: homeVersion.value, ...details })
  google(name, details)
}

/** What a click on a link means, by where it leads. Empty for links that are not worth counting. */
function clickName(href: string) {
  if (href.startsWith('mailto:')) return 'contato_email'
  if (href.includes('wa.me/')) return 'contato_whatsapp'
  if (site.bookingUrl && href.startsWith(site.bookingUrl)) return 'agendar_conversa'
  if (site.kevinUrl && href.startsWith(site.kevinUrl)) return 'abrir_kevin'
  if (href.endsWith('/conversa')) return 'ir_para_conversa'
  if (href.endsWith('#contato')) return 'ir_para_contato'
  if (href.endsWith('/kevin')) return 'ver_pagina_kevin'
  return ''
}

/**
 * Keeps the campaign labels (utm_source, utm_medium, utm_campaign…) the visitor arrived with, for this visit only.
 * They say which link was clicked, not who clicked it. The calendar hands them to Cal.com with a booking.
 */
function keepCampaign() {
  const labels = Object.fromEntries([...new URLSearchParams(location.search)].filter(([key]) => key.startsWith('utm_')))
  if (Object.keys(labels).length) sessionStorage.setItem('4o4:utm', JSON.stringify(labels))
}

export function startAnalytics(router: Router) {
  keepCampaign()
  loadUmami()
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest?.('a')
    const name = link && clickName(link.getAttribute('href') ?? '')
    if (name) track(name, { link_text: (link.textContent ?? '').trim().slice(0, 60) })
  })
  if (!analyticsOn) return
  const pageView = () => google('page_view', { page_location: location.href })
  watch(
    consent,
    (answer) => {
      // A no after a yes: Google's own switch stops everything from this page on.
      ;(window as unknown as Record<string, boolean>)[`ga-disable-${ID}`] = answer !== 'yes'
      if (answer === 'yes' && !gtag) (load(), pageView())
    },
    { immediate: true },
  )
  router.afterEach((to, from) => to.path !== from.path && pageView())
}
