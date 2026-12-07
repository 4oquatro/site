<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { analyticsOn, consent } from '@/analytics'
import { sectors } from '@/sectors'
import { site } from '@/site'
import Wordmark from './Wordmark.vue'

const groups = [
  {
    title: 'Serviço',
    links: [
      { label: 'Como a 4o4 trabalha', to: '/#servico' },
      { label: 'Diagnóstico', to: '/#etapas' },
      { label: 'Programa', to: '/#etapas' },
      { label: 'Certificado 4o4', to: '/#certificado' },
      { label: 'Conferir um certificado', to: '/certificado' },
    ],
  },
  {
    title: 'Kevin',
    links: [
      { label: 'Conhecer o Kevin', to: '/kevin' },
      { label: 'Ver demonstração', to: '/kevin#experimente' },
      ...(site.kevinUrl ? [{ label: 'Abrir o Kevin', href: site.kevinUrl }] : []),
    ],
  },
  { title: 'Por setor', links: sectors.map((sector) => ({ label: sector.name[0].toUpperCase() + sector.name.slice(1), to: `/para/${sector.slug}` })) },
  {
    title: 'A 4o4',
    links: [
      { label: 'No que acreditamos', to: '/#crenca' },
      { label: 'Perguntas frequentes', to: '/#perguntas' },
      { label: 'Blog', to: '/blog' },
      ...(site.canBook ? [{ label: site.cta, to: '/conversa' }] : []),
      { label: 'Contato', to: '/#contato' },
      { label: 'Privacidade', to: '/privacidade' },
    ],
  },
]
const word = 'inline-flex min-h-9 items-center text-fg-muted underline decoration-transparent underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-fg pointer-coarse:min-h-11'
const year = new Date().getFullYear()
const route = useRoute()

/** Smooth, unless the visitor asked the system for less motion. */
const toTop = () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
</script>

<template>
  <!-- Two steps lighter than the page: the end of the site reads as its own band on any page, with no line. -->
  <footer class="bg-raised">
    <div class="mx-auto w-full max-w-7xl px-5 pt-16 pb-10 sm:px-10 lg:pt-24">
    <div class="grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <Wordmark class="h-9" />
        <p class="display mt-6 max-w-sm text-2xl">Cibersegurança para empresas de 20 a 150 pessoas.</p>
        <a :href="`mailto:${site.email}`" class="mt-6 inline-flex h-11 items-center font-mono text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ site.email }}</a>
      </div>
      <nav v-for="group in groups" :key="group.title" :aria-label="group.title" class="lg:col-span-2">
        <h2 class="text-sm text-fg-subtle">{{ group.title }}</h2>
        <ul class="mt-3">
          <li v-for="link in group.links" :key="link.label">
            <a v-if="'href' in link" :href="link.href" target="_blank" rel="noopener" :class="word">{{ link.label }}</a>
            <RouterLink v-else :to="link.to" :class="word">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>
    <div class="mt-16 flex flex-col gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-fg-subtle sm:flex-row sm:items-center">
      <span>© {{ year }} 4o4<template v-if="site.legalName"> · {{ site.legalName }}</template></span>
      <span v-if="site.cnpj" class="font-mono text-xs">CNPJ {{ site.cnpj }}</span>
      <span v-if="route.path !== '/kevin'">{{ site.city }}</span>
      <button type="button" class="h-11 text-left underline decoration-transparent underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-fg sm:ml-auto" @click="toTop">Voltar ao topo</button>
      <button v-if="analyticsOn" type="button" class="h-11 text-left underline decoration-transparent underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-fg" @click="consent = ''">Contagem de visitas</button>
    </div>
    </div>
  </footer>
</template>
