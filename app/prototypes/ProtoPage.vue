<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { usePage } from '@/seo'

/**
 * PROTOTYPES. A page that shows the options for one part of the site, one under the other, for the owner to choose.
 * Nothing here is linked from the site or indexed. Once an option is chosen it moves to the real page and the rest goes.
 */
const props = defineProps<{ slug: string; title: string; brief: string }>()
usePage({ title: `Protótipo: ${props.title} — 4o4`, description: 'Protótipo interno.', path: `/prototipos/${props.slug}`, index: false })
</script>

<template>
  <div class="mx-auto w-full max-w-7xl px-5 pt-10 pb-6 sm:px-10">
    <RouterLink to="/prototipos" class="group inline-flex h-11 items-center gap-2 text-sm text-fg-subtle hover:text-fg">
      <ArrowLeft class="size-4 transition-transform duration-fast group-hover:-translate-x-1" aria-hidden="true" />
      Todos os protótipos
    </RouterLink>
    <h1 class="display mt-4 text-4xl md:text-5xl">{{ title }}</h1>
    <p class="mt-4 max-w-2xl text-lg text-fg-muted">{{ brief }}</p>
  </div>
  <slot />
</template>
