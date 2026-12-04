import type { Directive } from 'vue'

/**
 * Rises a block in the first time it enters the screen. The value is its place in a staggered group.
 * A block already on screen when the page opens stays as it is: hiding it to bring it back would make a reload flicker.
 */
let observer: IntersectionObserver | undefined
const watcher = () =>
  (observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  ))

export const reveal: Directive<HTMLElement, number | undefined> = {
  // In the built HTML the block is simply there; it only rises once the page is running.
  getSSRProps: () => ({}),
  mounted(element, binding) {
    if (element.getBoundingClientRect().top < window.innerHeight) return
    element.classList.add('reveal')
    if (binding.value) element.style.setProperty('--i', String(binding.value))
    watcher().observe(element)
  },
  unmounted: (element) => observer?.unobserve(element),
}
