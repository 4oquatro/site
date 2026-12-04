<script setup lang="ts">
import { computed } from 'vue'
import { digits, toRects } from '@/kevin/pixels'

/** One numeral in the blocks of the logo. */
const props = defineProps<{ digit: string }>()
const rects = computed(() => toRects(digits[props.digit]))
</script>

<template>
  <svg viewBox="0 0 6 10" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="block shrink-0">
    <rect v-for="(rect, index) in rects" :key="index" v-bind="rect" />
  </svg>
</template>
