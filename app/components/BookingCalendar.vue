<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { track } from '@/analytics'
import { homeVersion } from '@/home'
import SButton from '@/components/SButton.vue'
import { site } from '@/site'
import { theme, type Theme } from '@/theme'

/**
 * The Cal.com calendar, on the page (their inline embed), laid out the way Cal.com does on a wide screen:
 * what the conversation is, the days, the times, side by side.
 */
/**
 * `look` fixes the calendar's theme (for a block that is always light or dark) instead of following the site's.
 * `name` tells two calendars on one page apart for Cal.com.
 */
const props = withDefaults(defineProps<{ url: string; look?: Theme; name?: string }>(), { name: 'conversa' })
const look = computed(() => props.look ?? theme.value)
const box = ref<HTMLElement>()
const ready = ref(false)
/**
 * Cal.com does not always answer. After `WAIT`, or when it says the link failed, the block stops holding the calendar's
 * place and offers the same agenda in a tab of its own. If the calendar arrives after all, it takes the place back.
 */
const WAIT = 8000
const late = ref(false)
const stalled = computed(() => late.value && !ready.value)
/** The page around the calendar hears it, to stop saying that the times are right here. */
const emit = defineEmits<{ stalled: [is: boolean] }>()
watch(stalled, (is) => emit('stalled', is))
let waiting: ReturnType<typeof setTimeout> | undefined
function giveUp() {
  if (ready.value || late.value) return
  late.value = true
  track('agenda_demorou')
}
/** A tab left in the background is not waited on: a browser may hold the calendar back until someone looks. The count starts again when they do. */
function wait() {
  clearTimeout(waiting)
  waiting = setTimeout(() => (document.hidden ? document.addEventListener('visibilitychange', wait, { once: true }) : giveUp()), WAIT)
}
onBeforeUnmount(() => {
  clearTimeout(waiting)
  document.removeEventListener('visibilitychange', wait)
})
const SCRIPT = 'https://app.cal.com/embed/embed.js'

type CalApi = ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, CalApi>; loaded?: boolean }

/** Cal.com's own loader, written out: calls are queued until its script arrives. */
function cal(): CalApi {
  const host = window as unknown as { Cal?: CalApi }
  if (host.Cal) return host.Cal
  const api: CalApi = function (...args: unknown[]) {
    if (!api.loaded) {
      api.ns = {}
      api.q = api.q ?? []
      document.head.appendChild(document.createElement('script')).src = SCRIPT
      api.loaded = true
    }
    if (args[0] === 'init' && typeof args[1] === 'string') {
      const space: CalApi = api.ns![args[1]] ?? ((...inner: unknown[]) => void space.q!.push(inner))
      space.q = space.q ?? []
      api.ns![args[1]] = space
      space.q.push(args)
      api.q!.push(['initNamespace', args[1]])
      return
    }
    api.q!.push(args)
  }
  return (host.Cal = api)
}

/**
 * What Cal.com records with a booking: the utm_* labels the visitor arrived with (kept by app/analytics.ts), and the
 * version of the home they were given, as `utm_term` (after the campaign's own term, when it has one). Cal.com keeps
 * the five standard labels with no setup, so a booking made in a tab of its own counts for its version too.
 */
function labels(): Record<string, string> {
  let campaign: Record<string, string> = {}
  try {
    campaign = JSON.parse(sessionStorage.getItem('4o4:utm') ?? '{}')
  } catch {
    // No labels, then.
  }
  const term = [campaign.utm_term, homeVersion.value && `home-${homeVersion.value}`].filter(Boolean).join(' ')
  return term ? { ...campaign, utm_term: term } : campaign
}
/** The agenda in a tab of its own, with the same labels. The plain address until the page runs. */
const link = ref(props.url)

onMounted(show)

function show() {
  link.value = `${props.url}?${new URLSearchParams(labels())}`
  const Cal = cal()
  Cal('init', props.name, { origin: 'https://cal.com' })
  const space = Cal.ns![props.name]
  space('inline', { elementOrSelector: box.value, calLink: props.url.replace(/^https:\/\/cal\.com\//, ''), config: { layout: 'month_view', ...labels() } })
  // The calendar wears the site's theme, dark or light, and follows it when the visitor switches.
  // The theme goes only through `ui`: one fixed in the link's config would win over every later change.
  const dress = () => space('ui', { theme: look.value, layout: 'month_view', cssVarsPerTheme: { light: { 'cal-brand': '#bf0013' }, dark: { 'cal-brand': '#ff4d5e' } } })
  dress()
  watch(look, dress)
  space('on', { action: 'linkReady', callback: () => (ready.value = true) })
  space('on', { action: 'linkFailed', callback: giveUp })
  wait()
  space('on', { action: 'bookingSuccessful', callback: () => track('conversa_marcada') })
}
</script>

<template>
  <div>
    <!-- The space is held at the calendar's final height (stacked on a phone, side by side from md up),
         so nothing below moves and no scrollbar flashes while Cal.com grows its frame. -->
    <div class="relative overflow-hidden" :class="{ 'min-h-[59rem] md:min-h-[36rem]': !stalled }">
      <!-- Shows while Cal.com answers, and gains a way out when it takes too long. -->
      <div v-if="!ready" role="status" :class="{ 'absolute inset-x-0 top-0': !stalled }">
        <p class="font-mono text-sm text-fg-subtle">{{ stalled ? 'A agenda não abriu aqui.' : 'Abrindo a agenda…' }}</p>
        <template v-if="stalled">
          <SButton :href="link" variant="primary" class="mt-5">Abrir a agenda em outra aba</SButton>
          <p class="mt-4 text-sm text-fg-muted">
            Se preferir, escreva para
            <a :href="`mailto:${site.email}`" class="font-mono text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ site.email }}</a>.
          </p>
        </template>
      </div>
      <!-- Kept at its width while it waits out of sight, so a calendar that arrives late is laid out right.
           Out of sight for everyone: Cal.com writes its own error in here, in English. -->
      <div ref="box" class="relative w-full" :class="{ 'invisible h-0 overflow-hidden': stalled }" :aria-hidden="stalled || undefined" />
    </div>
    <p class="mt-4 text-sm text-fg-subtle">
      A agenda é do Cal.com, o sistema de agendamento que usamos.
      <a v-if="!stalled" :href="link" target="_blank" rel="noopener" class="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Abrir em outra aba</a>
    </p>
  </div>
</template>
