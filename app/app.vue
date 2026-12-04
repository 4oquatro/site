<script setup lang="ts">
import ConsentBar from './components/ConsentBar.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import { useHead } from '#imports'
import { theme } from './theme'

useHead({ htmlAttrs: { 'data-theme': theme } })
</script>

<template>
  <a href="#conteudo" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-fg focus:px-3 focus:py-2 focus:text-canvas">Pular para o conteúdo</a>
  <SiteHeader />
  <main id="conteudo"><NuxtPage /></main>
  <SiteFooter />
  <ConsentBar />
</template>
