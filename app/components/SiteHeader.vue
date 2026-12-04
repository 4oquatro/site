<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useWindowScroll } from '@vueuse/core'
import { ArrowLeft, Moon, Sun } from 'lucide-vue-next'
import { RouterLink, useRoute } from 'vue-router'
import { useNuxtApp } from '#imports'
import { site } from '@/site'
import { theme, toggleTheme } from '@/theme'
import SButton from './SButton.vue'
import Wordmark from './Wordmark.vue'

const links = [
  { to: '/#servico', label: 'Serviço' },
  { to: '/kevin', label: 'Kevin' },
  { to: '/blog', label: 'Blog' },
  { to: '/certificado', label: 'Certificados' },
]
const route = useRoute()

/**
 * The bar leaves when the page is scrolled down, so nothing sits over the content, and comes back as soon as the
 * visitor scrolls up: the menu is always one small gesture away, with no need to go back to the top.
 */
const { y } = useWindowScroll()
const atTop = computed(() => y.value < 8)
const hidden = ref(false)
// Measured from where the direction was last decided, not from the previous event: a slow scroll moves a pixel or two
// per event and must still count, while a trembling finger or an elastic bounce must not flip the bar.
let anchor = 0
watch(y, (now) => {
  if (Math.abs(now - anchor) < 8) return
  hidden.value = now > anchor && now > 64
  anchor = now
})
/**
 * The bar takes the red of any red band it is over (the stage a page opens on, or one further down), and the page's
 * own colours everywhere else. Before the page is measured, a page that opens on the red stage starts red.
 */
const red = ref(route.meta.red === true)
function measure() {
  const middle = 32
  red.value = [...document.querySelectorAll('main [data-theme="red"]')].some((band) => {
    const { top, bottom, width } = band.getBoundingClientRect()
    // Only a band as wide as the page counts: a red card inside a section is not the ground the bar is over.
    return top <= middle && bottom > middle && width >= document.documentElement.clientWidth
  })
}
watch(y, measure)
onMounted(measure)
useNuxtApp().hook('page:finish', () => void nextTick(measure))
</script>

<template>
  <!-- Holds the bar's place in the page. A red page has none: its stage starts under the bar. -->
  <div v-if="route.meta.red !== true" class="h-16" aria-hidden="true" />
  <!-- Never hidden while something in it has the keyboard focus. A click also leaves focus on a link, so only focus that shows a ring counts. -->
  <div
    :data-theme="red ? 'red' : undefined"
    class="fixed inset-x-0 top-0 z-nav transition duration-base has-[:focus-visible]:translate-y-0 motion-reduce:transition-none"
    :class="[hidden && '-translate-y-full', atTop ? 'bg-transparent' : 'bg-canvas shadow-lg']"
  >
    <header class="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-5 sm:gap-8 sm:px-10">
      <RouterLink to="/" aria-label="4o4, início" class="flex h-11 items-center"><Wordmark class="h-[18px]" /></RouterLink>
      <!-- Not everyone knows the logo goes home: away from the home page, say it with the same back arrow the pages use. -->
      <RouterLink
        v-if="route.path !== '/'"
        to="/"
        class="group -ml-2 flex h-11 items-center gap-2 text-sm text-fg-subtle transition-colors duration-fast hover:text-fg"
      >
        <ArrowLeft class="size-4 transition-transform duration-fast group-hover:-translate-x-1" aria-hidden="true" />
        <!-- On a phone there is no room for the word beside the button: the arrow alone, still read out as "Início". -->
        <span class="sr-only sm:not-sr-only">Início</span>
      </RouterLink>
      <nav aria-label="Seções" class="ml-auto hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="flex h-11 items-center text-sm text-fg-subtle underline decoration-transparent underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-fg"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
      <!-- The icon shows the theme the button leads to. Drawn in the browser only: the server cannot know the visitor's theme. -->
      <div class="-mr-4 ml-auto size-11 md:-mx-4">
        <ClientOnly>
          <button
            type="button"
            class="grid size-11 place-items-center text-fg-subtle transition-colors duration-fast hover:text-fg"
            :aria-label="theme === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'"
            @click="toggleTheme"
          >
            <component :is="theme === 'dark' ? Sun : Moon" class="size-4" aria-hidden="true" />
          </button>
        </ClientOnly>
      </div>
      <SButton :href="site.talk" size="sm">{{ site.cta }}</SButton>
    </header>
  </div>
</template>
