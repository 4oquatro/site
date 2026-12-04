<script setup lang="ts">
/** One option on a prototype page: a labelled bar, then the option itself at full width, exactly as it would sit on the site. */
defineProps<{ letter: string; name: string; note?: string }>()
</script>

<template>
  <section :id="`opcao-${letter.toLowerCase()}`" class="mt-16 first-of-type:mt-6">
    <div class="mx-auto flex w-full max-w-7xl flex-wrap items-baseline gap-x-4 gap-y-1 border-t-2 border-fg px-5 pt-3 pb-4 sm:px-10">
      <span class="font-mono text-xs text-brand-fg">opção {{ letter }}</span>
      <h2 class="text-lg font-medium">{{ name }}</h2>
      <p v-if="note" class="text-sm text-fg-subtle">{{ note }}</p>
    </div>
    <div class="border-y border-line"><slot /></div>
  </section>
</template>
