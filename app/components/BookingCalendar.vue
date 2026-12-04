<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { track } from '@/analytics'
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

/** The utm_* labels the visitor arrived with (kept by app/analytics.ts), so Cal.com records them with the booking. */
function campaign(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem('4o4:utm') ?? '{}')
  } catch {
    return {}
  }
}

onMounted(show)

function show() {
  const Cal = cal()
  Cal('init', props.name, { origin: 'https://cal.com' })
  const space = Cal.ns![props.name]
  space('inline', { elementOrSelector: box.value, calLink: props.url.replace(/^https:\/\/cal\.com\//, ''), config: { layout: 'month_view', ...campaign() } })
  // The calendar wears the site's theme, dark or light, and follows it when the visitor switches.
  // The theme goes only through `ui`: one fixed in the link's config would win over every later change.
  const dress = () => space('ui', { theme: look.value, layout: 'month_view', cssVarsPerTheme: { light: { 'cal-brand': '#bf0013' }, dark: { 'cal-brand': '#ff4d5e' } } })
  dress()
  watch(look, dress)
  space('on', { action: 'linkReady', callback: () => (ready.value = true) })
  space('on', { action: 'bookingSuccessful', callback: () => track('conversa_marcada') })
}
</script>

<template>
  <div>
    <!-- The space is held at the calendar's final height (stacked on a phone, side by side from md up),
         so nothing below moves and no scrollbar flashes while Cal.com grows its frame. -->
    <div class="relative min-h-[59rem] overflow-hidden md:min-h-[36rem]">
      <!-- Shows while Cal.com answers. -->
      <p v-if="!ready" class="absolute inset-x-0 top-0 font-mono text-sm text-fg-subtle">Abrindo a agenda…</p>
      <div ref="box" class="relative w-full" />
    </div>
    <p class="mt-4 text-sm text-fg-subtle">
      A agenda é do Cal.com.
      <a :href="url" target="_blank" rel="noopener" class="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Abrir em outra aba</a>
    </p>
  </div>
</template>
