<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { usePreferredReducedMotion, useRafFn } from '@vueuse/core'
import type { PresenceState } from './presence'
import { cellsOfMark, frameAt, morph, STATE_CHANGE, stillCells, type MarkFrame } from './markAnimation'
import { marks, origin, PIXEL, VIEWBOX, type PixelMark } from './pixels'

/**
 * Kevin's mark. With a `state` it is alive (see markAnimation.ts). Without one, or under
 * reduced motion, it is the still mark.
 */
const props = withDefaults(
  defineProps<{
    mark?: PixelMark['id']
    state?: PresenceState
    /** Accessible name. Empty string hides the logo from assistive tech. */
    label?: string
  }>(),
  { mark: 'prompt', label: 'Kevin' },
)

const motion = usePreferredReducedMotion()
const alive = computed(() => props.mark === 'prompt' && props.state !== undefined && motion.value !== 'reduce')
const still = computed<MarkFrame>(() => ({ cells: props.mark === 'prompt' ? stillCells : cellsOfMark(marks[props.mark].rows) }))
const offset = computed(() => origin(marks[props.mark].rows))

const frame = shallowRef<MarkFrame>(still.value)
let stateStartedAt = performance.now()
let previous = frame.value

// A state change never jumps: the pixels on screen travel to where the new state begins.
watch(() => props.state, () => {
  previous = frame.value
  stateStartedAt = performance.now()
})
watch([alive, still], () => !alive.value && (frame.value = still.value))

useRafFn(({ timestamp }) => {
  if (!alive.value || !props.state) return
  const elapsed = timestamp - stateStartedAt
  const next = frameAt(props.state, elapsed)
  const cells = elapsed < STATE_CHANGE ? morph(previous.cells, next.cells, elapsed / STATE_CHANGE) : next.cells
  frame.value = { cells: cells.map((cell) => ({ ...cell, x: Math.round(cell.x), y: Math.round(cell.y) })), inverted: next.inverted }
})
</script>

<template>
  <svg
    :viewBox="`0 0 ${VIEWBOX} ${VIEWBOX}`"
    shape-rendering="crispEdges"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : true"
    class="block shrink-0"
  >
    <rect :width="VIEWBOX" :height="VIEWBOX" :class="frame.inverted ? 'fill-white' : 'fill-red'" />
    <g :transform="`translate(${offset.x} ${offset.y})`" :class="frame.inverted ? 'fill-red' : 'fill-white'">
      <rect v-for="(cell, index) in frame.cells" :key="index" :x="cell.x" :y="cell.y" :width="cell.size ?? PIXEL" :height="cell.size ?? PIXEL" />
    </g>
  </svg>
</template>
