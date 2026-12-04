<script setup lang="ts">
import { computed } from 'vue'
import { GLYPH_SIZE, glyphs, toRects } from '@/kevin/pixels'

export type Tone = 'success' | 'warning' | 'danger' | 'neutral'

/** Pixel glyph for a status. Status is never colour alone: it always comes with a word. */
const props = defineProps<{ tone: Tone; size?: 'sm' | 'md' | 'lg' | 'xl' }>()
const sizes = { sm: 'size-3.5', md: 'size-5', lg: 'size-8', xl: 'size-14' }
const colors = { success: 'text-success', warning: 'text-warning', danger: 'text-danger', neutral: 'text-fg-muted' }
const rects = computed(() => toRects([...glyphs[props.tone]]))
</script>

<template>
  <svg :viewBox="`0 0 ${GLYPH_SIZE} ${GLYPH_SIZE}`" shape-rendering="crispEdges" fill="currentColor" class="shrink-0" :class="[colors[tone], sizes[size ?? 'md']]" aria-hidden="true">
    <rect v-for="(rect, index) in rects" :key="index" v-bind="rect" />
  </svg>
</template>
