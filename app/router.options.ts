import type { RouterConfig } from '@nuxt/schema'
import type { RouterScrollBehavior } from 'vue-router'
import { useNuxtApp } from '#imports'

// Inside a page the scroll glides to the section. Arriving at another page it is put in place as soon as that page
// is on screen, under the transition.
export default {
  scrollBehavior(to, from, saved) {
    const samePage = to.path === from.path
    const behavior = samePage ? 'smooth' : 'instant'
    const position: Awaited<ReturnType<RouterScrollBehavior>> = saved ? { ...saved, behavior } : to.hash ? { el: to.hash, behavior } : { top: 0, behavior }
    if (samePage || !from.matched.length) return position
    const nuxt = useNuxtApp()
    return new Promise((resolve) => nuxt.hooks.hookOnce('page:finish', () => resolve(position)))
  },
} satisfies RouterConfig
