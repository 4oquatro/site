import { useLocalStorage } from '@vueuse/core'

export type Theme = 'dark' | 'light'

/**
 * A visitor who never chose gets the theme their browser or system asks for; dark where it says nothing.
 * A choice made with the button in the top bar is kept on this device and wins from then on.
 * app.vue puts the theme on <html>; a script in nuxt.config.ts does the same before first paint.
 */
const preferred = (): Theme => (import.meta.client && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
export const theme = useLocalStorage<Theme>('4o4:theme', preferred(), { writeDefaults: false })
export const toggleTheme = () => (theme.value = theme.value === 'dark' ? 'light' : 'dark')
