<script setup lang="ts">
import { site } from '@/site'
import SButton from './SButton.vue'
</script>

<template>
  <!-- Where an article or a list ends: the two ways in. -->
  <aside data-theme="red" class="bg-canvas">
    <div class="mx-auto grid w-full max-w-7xl items-end gap-x-16 gap-y-8 px-5 py-16 sm:px-10 lg:grid-cols-12 lg:py-24">
      <p class="display text-4xl md:text-5xl lg:col-span-7">Quer saber como está a sua empresa?</p>
      <div class="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
        <SButton :href="site.talk" variant="primary" size="lg">{{ site.cta }}</SButton>
        <SButton href="/kevin" size="lg">Conhecer o Kevin</SButton>
      </div>
    </div>
  </aside>
</template>
