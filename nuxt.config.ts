import { existsSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import { indexing } from './build/indexing'
import { articles } from './build/posts'

// Nuxt reads .env. Values only for this machine while developing (a test Analytics ID, for one) go in .env.development.local.
if (process.env.NODE_ENV !== 'production' && existsSync('.env.development.local')) process.loadEnvFile('.env.development.local')

/**
 * The site is built as plain files: `npm run build` writes every page as HTML into dist/, and any static host serves it.
 * There is no server of the site in production.
 */
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  telemetry: false,
  // Same strictness the code was written under.
  typescript: { tsConfig: { compilerOptions: { noUncheckedIndexedAccess: false } } },
  css: ['~/design/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0, viewport-fit=cover' },
        { name: 'color-scheme', content: 'dark light' },
        { name: 'theme-color', content: '#BF0013' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      // Applies the theme before first paint: the saved choice, or else what the browser asks for (see app/theme.ts).
      script: [
        { key: 'theme', innerHTML: "try{const t=localStorage.getItem('4o4:theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch{}" },
        // Draws the version of the home (see app/home.ts) before first paint: ?home=1|2, or the saved one, or a coin toss.
        { key: 'home', innerHTML: "try{const q=new URLSearchParams(location.search).get('home'),s=localStorage.getItem('4o4:home'),v=q==='1'||q==='2'?q:s==='1'||s==='2'?s:Math.random()<.5?'1':'2';localStorage.setItem('4o4:home',v);document.documentElement.dataset.home=v}catch{document.documentElement.dataset.home='1'}" },
      ],
    },
  },
  vite: {
    plugins: [tailwindcss(), articles(process.env.NODE_ENV !== 'production')],
    // Answers under a Tailscale name too (tailscale serve), to open the site from other devices on the tailnet.
    server: { allowedHosts: ['.ts.net'] },
  },
  nitro: {
    // Starts at the first page and follows every link, so a page exists as a file once something links to it.
    // /404 is asked for by name: nothing links to it. build/indexing.ts turns it into 404.html.
    prerender: { crawlLinks: true, routes: ['/', '/404'] },
  },
  hooks: {
    'nitro:init': indexing,
    // The prototype pages (app/pages/prototipos) exist only in development: the published site has no such routes.
    'pages:extend': (pages) => {
      if (process.env.NODE_ENV !== 'production') return
      for (let index = pages.length - 1; index >= 0; index--) if (pages[index].path.startsWith('/prototipos')) pages.splice(index, 1)
    },
  },
})
