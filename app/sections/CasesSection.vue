<script setup lang="ts">
import type { Sector } from '@/sectors'

/** Real work for real companies of the sector. The page shows this only when there is one to tell. */
defineProps<{ cases: Sector['cases'] }>()
</script>

<template>
  <section v-if="cases.length" id="casos" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <h2 v-reveal class="display text-4xl md:text-5xl">O que já fizemos.</h2>
    <ul class="mt-10 border-b border-line lg:mt-12">
      <li v-for="(item, index) in cases" :key="item.title" v-reveal="index" class="grid gap-x-16 gap-y-3 border-t border-line py-8 lg:grid-cols-12">
        <span class="display text-3xl lg:col-span-4">{{ item.title }}</span>
        <span class="text-lg text-fg-muted lg:col-span-4">{{ item.what }}</span>
        <span class="text-lg font-medium lg:col-span-4">{{ item.result }}</span>
      </li>
    </ul>
  </section>
</template>
