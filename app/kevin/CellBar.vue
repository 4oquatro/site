<script setup lang="ts">
/** A 0–100 value on the brand grid: one cell per two points. Used for the score and for its history. */
const props = defineProps<{ value: number; /** A second value marked in red, such as the sector average. */ marker?: number }>()
const CELLS = 50
const cellOf = (points: number) => Math.round((points / 100) * CELLS)
</script>

<template>
  <div class="flex gap-px" aria-hidden="true">
    <span
      v-for="cell in CELLS"
      :key="cell"
      class="h-3 flex-1"
      :class="props.marker !== undefined && cell === cellOf(props.marker) ? 'bg-brand-fg' : cell <= cellOf(props.value) ? 'bg-fg' : 'bg-neutral-soft'"
    />
  </div>
</template>
