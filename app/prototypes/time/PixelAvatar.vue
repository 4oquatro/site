<script setup lang="ts">
import { computed } from 'vue'

/**
 * A portrait made of pixels, standing in for a photo that does not exist yet.
 * The pattern is mirrored left to right and comes from the seed alone, so the same person always gets the same face.
 */
const props = withDefaults(defineProps<{ seed: string; size?: 5 | 7 }>(), { size: 7 })

const cells = computed(() => {
  // FNV-1a turns the seed into a number; xorshift then deals one bit per cell of the left half.
  let state = 2166136261
  for (const char of props.seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619)
  const next = () => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 4294967296
  }
  const half = Math.ceil(props.size / 2)
  const filled: { x: number; y: number }[] = []
  for (let y = 0; y < props.size; y++) {
    for (let x = 0; x < half; x++) {
      if (next() < 0.52) continue
      filled.push({ x, y })
      if (x !== props.size - 1 - x) filled.push({ x: props.size - 1 - x, y })
    }
  }
  return filled
})
</script>

<template>
  <svg :viewBox="`0 0 ${size} ${size}`" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="block aspect-square shrink-0">
    <rect v-for="cell in cells" :key="`${cell.x}-${cell.y}`" :x="cell.x" :y="cell.y" width="1" height="1" />
  </svg>
</template>
