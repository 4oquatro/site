<script setup lang="ts">
import { computed } from 'vue'
import { PIXEL, toRects } from '@/kevin/pixels'

/**
 * A very large object made of pixels, set behind the content as a layer. Decoration only.
 * It drifts a little against the scroll where the browser can tie an animation to it.
 */
const props = defineProps<{ rows: readonly string[] }>()
const rects = computed(() => toRects([...props.rows]))
const box = computed(() => `0 0 ${props.rows[0].length * PIXEL} ${props.rows.length * PIXEL}`)
</script>

<template>
  <svg :viewBox="box" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="drift pointer-events-none absolute select-none">
    <rect v-for="(rect, index) in rects" :key="index" v-bind="rect" />
  </svg>
</template>

<style scoped>
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .drift {
      animation: drift linear both;
      animation-timeline: view();
    }
  }
}
@keyframes drift {
  from {
    transform: translateY(10%);
  }
  to {
    transform: translateY(-10%);
  }
}
</style>
