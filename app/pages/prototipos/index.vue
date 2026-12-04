<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { usePage } from '@/seo'

/** PROTOTYPES. The list of prototype pages. Not linked from the site, not indexed. */
usePage({ title: 'Protótipos — 4o4', description: 'Protótipos internos.', path: '/prototipos', index: false })

const pages = [
  { slug: 'certificados', title: 'Certificados', what: 'A página de um certificado com o crachá, e o desenho do selo da empresa.' },
  { slug: 'time', title: 'Quem faz a 4o4', what: 'Só protótipo, até existirem nome, função e experiência reais.' },
]
</script>

<template>
  <section class="mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-10 lg:pt-16 lg:pb-28">
    <p class="font-mono text-xs text-brand-fg">interno</p>
    <h1 class="display mt-4 text-5xl md:text-display">Protótipos.</h1>
    <p class="mt-6 max-w-2xl text-xl text-fg-muted">Opções para cada parte da home, lado a lado. Nada daqui está no site: escolha uma de cada e ela vai para a página de verdade.</p>
    <ol class="mt-12 border-b border-line">
      <li v-for="(page, index) in pages" :key="page.slug" class="border-t border-line">
        <RouterLink :to="`/prototipos/${page.slug}`" class="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-6 lg:grid-cols-12 lg:gap-x-16">
          <span class="font-mono text-xs text-fg-subtle lg:col-span-1">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="display text-3xl underline decoration-transparent underline-offset-4 transition-colors duration-fast group-hover:decoration-fg lg:col-span-5">{{ page.title }}</span>
          <span class="col-start-2 mt-2 text-lg text-fg-muted lg:col-span-6 lg:col-start-auto lg:mt-0">{{ page.what }}</span>
        </RouterLink>
      </li>
    </ol>
  </section>
</template>
