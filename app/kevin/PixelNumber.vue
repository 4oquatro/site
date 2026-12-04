<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { usePreferredReducedMotion, useTransition } from '@vueuse/core'
import { DIGIT_COLUMNS, digits } from './pixels'

/** The score in the block numerals of the 4o4 logo. Only lit blocks are drawn. Counts up on reveal. */
const props = defineProps<{ value: number; label: string }>()
const motion = usePreferredReducedMotion()
const source = ref(0)
const animated = useTransition(source, { duration: 1200, disabled: computed(() => motion.value === 'reduce') })
onMounted(() => (source.value = props.value))
const GAP_COLUMNS = 1

const columns = computed(() => {
  const chars = String(Math.round(animated.value)).split('')
  const rows = digits['0'].map((_, row) => chars.map((char) => digits[char][row]).join('.'.repeat(GAP_COLUMNS)))
  return { count: chars.length * DIGIT_COLUMNS + (chars.length - 1) * GAP_COLUMNS, cells: rows.join('').split('') }
})
</script>

<template>
  <div class="matrix grid w-full gap-1" :style="{ '--columns': columns.count }" role="img" :aria-label="label">
    <span v-for="(cell, index) in columns.cells" :key="index" class="aspect-square" :class="cell === 'X' && 'bg-fg'" />
  </div>
</template>

<style scoped>
.matrix {
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
}
</style>
