<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import PixelDigit from '@/components/PixelDigit.vue'
import SButton from '@/components/SButton.vue'
import type { Sector } from '@/sectors'
import { site } from '@/site'

/** What is particular to one sector: what it holds, how it usually goes wrong, and where the 4o4 starts. */
defineProps<{ sector: Sector }>()
/** A keyhole, more or less: a square with a slot. */
const LOCK = ['XXXXX', 'X.X.X', 'X...X', 'XX.XX', 'XXXXX']
</script>

<template>
  <section id="setor" data-theme="light" class="relative overflow-hidden bg-canvas">
    <BigPixels :rows="LOCK" class="-top-[4%] -right-[30%] h-[55%] text-neutral-soft lg:-right-[4%]" />
    <div class="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-32">
      <p v-reveal class="text-sm text-fg-muted">O que está em jogo</p>
      <h2 v-reveal class="display mt-4 max-w-5xl text-5xl md:text-display">{{ sector.stakesTitle }}</h2>
      <ul class="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-3">
        <li v-for="(item, index) in sector.stakes" :key="item.title" v-reveal="index" class="border-t-2 border-fg py-6">
          <span class="display block text-2xl md:text-3xl">{{ item.title }}</span>
          <span class="mt-3 block text-lg text-fg-muted">{{ item.detail }}</span>
        </li>
      </ul>

      <h2 v-reveal class="display mt-20 text-4xl md:text-5xl lg:mt-32">Onde costuma dar errado.</h2>
      <ol class="mt-10 border-b border-line lg:mt-12">
        <li v-for="(item, index) in sector.scams" :key="item.title" v-reveal="index" class="grid items-baseline gap-x-16 gap-y-2 border-t border-line py-6 lg:grid-cols-12 lg:py-8">
          <span class="font-mono text-xs text-fg-subtle lg:col-span-1">0{{ index + 1 }}</span>
          <span class="display text-3xl md:text-4xl lg:col-span-5">{{ item.title }}</span>
          <span class="max-w-xl text-lg text-fg-muted lg:col-span-6">{{ item.detail }}</span>
        </li>
      </ol>

      <div class="mt-20 grid gap-x-16 gap-y-10 lg:mt-32 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 v-reveal class="display text-4xl md:text-5xl">Por onde a 4o4 começa.</h2>
          <p v-reveal="1" class="mt-6 max-w-xl text-lg text-fg-muted">Antes de qualquer ferramenta, três perguntas. O resto do trabalho sai das respostas.</p>
          <div v-reveal="2" class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <SButton :href="site.talkHere" variant="primary">{{ site.cta }}</SButton>
            <SButton href="/#servico" variant="ghost">Como a 4o4 trabalha</SButton>
          </div>
        </div>
        <ol class="self-end border-b border-line lg:col-span-7">
          <li v-for="(item, index) in sector.focus" :key="item" v-reveal="index" class="grid grid-cols-[2.5rem_1fr] items-center gap-x-6 border-t border-line py-5">
            <PixelDigit :digit="String(index + 1)" class="h-10 text-brand" />
            <span class="display text-xl md:text-2xl">{{ item }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
