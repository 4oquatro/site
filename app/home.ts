import { onMounted, ref } from 'vue'

/**
 * Which of the two versions of the home this visitor sees. Drawn once, at random, and kept on the device, so the same
 * person always gets the same one. The drawing itself happens in a small script in the page head (nuxt.config.ts),
 * before the first paint; this file only reads the result. `?home=1` or `?home=2` in the address forces a version.
 * The version goes with every Analytics event as `home_version`, which is how the two are compared.
 */
export type HomeVersion = '1' | '2'
export const HOME_KEY = '4o4:home'
/** Empty on the server and until the page runs: the calendar of version 1 waits for it. */
export const homeVersion = ref<HomeVersion | ''>('')
if (import.meta.client) homeVersion.value = document.documentElement.dataset.home === '2' ? '2' : '1'

/**
 * '' in the built HTML and until the page runs, then the visitor's version. A page uses it to drop the other version
 * from the document, so what is read aloud, searched or indexed after that has one main title and one contact block.
 */
export function useHomeVersion() {
  const only = ref<HomeVersion | ''>('')
  onMounted(() => (only.value = homeVersion.value || '1'))
  return only
}
