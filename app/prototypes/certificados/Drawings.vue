<script setup lang="ts">
/**
 * PROTOTYPE. Emblem options for the Programa badge, on a dark and on a light ground. A is the emblem in use.
 * The files come from ../selos/marks.ts, outside this project.
 */
const props = defineProps<{ names: string[] }>()
const files = import.meta.glob<string>('./desenhos/*.svg', { eager: true, query: '?url', import: 'default' })
const options = props.names.map((name, index) => ({ name, letter: 'ABCDE'[index], src: files[`./desenhos/programa-${'abcde'[index]}.svg`] }))
</script>

<template>
  <div class="grid lg:grid-cols-2">
    <div v-for="ground in ['#0e0e10', '#f5f5f7']" :key="ground" class="flex flex-wrap justify-center gap-x-6 gap-y-8 px-5 py-12 sm:px-10" :style="{ background: ground, color: ground === '#0e0e10' ? '#f5f5f7' : '#0e0e10' }">
      <figure v-for="option in options" :key="option.letter" class="w-[152px]">
        <img :src="option.src" :alt="option.name" width="152" height="136" class="block" />
        <figcaption class="mt-4 text-center text-sm"><span class="font-mono text-xs">{{ option.letter }}</span> {{ option.name }}</figcaption>
      </figure>
    </div>
  </div>
</template>
