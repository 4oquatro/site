<script setup lang="ts">
import { computed } from 'vue'

/** Rows of X and dots drawn as blocks, in the current text colour: one rect per run. */
const props = defineProps<{ rows: readonly string[] }>()
const runs = computed(() => props.rows.flatMap((row, y) => [...row.matchAll(/X+/g)].map((run) => ({ x: run.index, y, width: run[0].length }))))
</script>

<template>
  <svg :viewBox="`0 0 ${rows[0]!.length} ${rows.length}`" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="block h-auto w-full">
    <rect v-for="run in runs" :key="`${run.x}-${run.y}`" :x="run.x" :y="run.y" :width="run.width" height="1" />
  </svg>
</template>
