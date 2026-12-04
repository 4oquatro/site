import { defineNuxtPlugin, useRouter } from '#imports'

/** Going from one page to another, the new page wipes in over the old one, drawn by the browser (see "page transitions" in main.css). */
export default defineNuxtPlugin((nuxt) => {
  if (!document.startViewTransition) return
  let pageIsReady: (() => void) | undefined
  useRouter().beforeResolve((to, from) => {
    if (!from.matched.length || to.path === from.path) return
    return new Promise<void>((proceed) => {
      document.startViewTransition(() => new Promise<void>((ready) => ((pageIsReady = ready), proceed())))
    })
  })
  // The new page is shown only once it is on screen and the router has put the scroll in place, a tick later.
  const show = () => void setTimeout(() => (pageIsReady?.(), (pageIsReady = undefined)))
  nuxt.hook('page:finish', show)
  nuxt.hook('app:error', show)
})
