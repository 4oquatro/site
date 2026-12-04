<script setup lang="ts">
import { computed } from 'vue'
import { PIXEL, toRects } from '@/kevin/pixels'

/**
 * A stand-in for a client's logo: a small pixel glyph and "Exemplo N", in one colour (currentColor).
 * A real logo replaces this with its monochrome SVG at the same height (`h-6 w-auto max-w-full`, fill="currentColor"),
 * inside the fixed-height box the section gives it. Real logos only with the client's written permission.
 */
const props = defineProps<{ n: number }>()

/** Six made-up 5×5 marks, one per placeholder. They mean nothing. */
const glyphs = [
  ['XXXXX', 'X...X', 'X.X.X', 'X...X', 'XXXXX'],
  ['X.X.X', '.X.X.', 'X.X.X', '.X.X.', 'X.X.X'],
  ['XX...', 'XX...', 'XXXXX', '...XX', '...XX'],
  ['..X..', '.XXX.', 'XXXXX', '.XXX.', '..X..'],
  ['XXXXX', '.....', 'XXXXX', '.....', 'XXXXX'],
  ['X...X', 'XX.XX', 'X.X.X', 'X...X', 'X...X'],
]
const rows = computed(() => glyphs[(props.n - 1) % glyphs.length])
const rects = computed(() => toRects(rows.value))
const side = 5 * PIXEL
</script>

<template>
  <span class="inline-flex items-center gap-2 whitespace-nowrap">
    <svg :viewBox="`0 0 ${side} ${side}`" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="size-4 shrink-0 sm:size-5">
      <rect v-for="(rect, index) in rects" :key="index" v-bind="rect" />
    </svg>
    <span class="display text-sm sm:text-lg">Exemplo {{ n }}</span>
  </span>
</template>
