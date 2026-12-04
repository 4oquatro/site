<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import SButton from '@/components/SButton.vue'
import { digits } from '@/kevin/pixels'
import { usePage } from '@/seo'

usePage({ title: 'Não encontrado — 4o4', description: 'Esta página não existe.', path: '/404', index: false })

/** The page the company is named after. Here the answer is the right one. */
const NUMERALS = digits['0'].map((_, row) => ['4', '0', '4'].map((digit) => digits[digit][row]).join('.'))
</script>

<template>
  <section data-theme="red" class="relative overflow-hidden bg-canvas">
    <BigPixels :rows="NUMERALS" class="top-[12%] left-1/2 w-[150%] -translate-x-1/2 text-red-700 sm:w-[110%] lg:top-[4%] lg:w-[92%]" />
    <div class="relative mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-end px-5 pt-24 pb-10 sm:px-10 lg:pb-16">
      <p class="font-mono text-sm text-fg-subtle">erro 404</p>
      <h1 class="display mt-4 text-[clamp(3.5rem,13vw,11rem)] leading-[0.95]">Não encontrado.</h1>
      <div class="mt-8 grid items-end gap-x-16 gap-y-8 lg:grid-cols-12">
        <p class="max-w-xl text-xl text-fg-muted lg:col-span-7">
          Esta página não existe. Para a gente é quase um elogio: é exatamente o que um ataque deveria encontrar quando procura uma entrada na sua empresa.
        </p>
        <div class="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <SButton href="/" variant="primary" size="lg">Voltar ao início</SButton>
          <SButton href="/#etapas" size="lg">Ver o serviço</SButton>
        </div>
      </div>
    </div>
  </section>
</template>
