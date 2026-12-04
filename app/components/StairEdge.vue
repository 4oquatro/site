<script setup lang="ts">
import { PIXEL, toRects } from '@/kevin/pixels'

/**
 * The edge between two sections as a staircase of pixel blocks: the red section climbs into the one above it.
 * Thirty-two columns wide, so the blocks stay square at any width. Static: it is an edge, not an animation.
 * It goes at the end of the section above and takes the colour of the one below (red unless told otherwise).
 */
const rows = [
  '......................X.XXXXXXXX',
  '..............X.XXXXXXXXXXXXXXXX',
  '......X.XXXXXXXXXXXXXXXXXXXXXXXX',
  'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
]
const rects = toRects(rows)
const box = `0 0 ${rows[0]!.length * PIXEL} ${rows.length * PIXEL}`
</script>

<template>
  <svg :viewBox="box" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="-mb-px block w-full text-red">
    <rect v-for="(rect, index) in rects" :key="index" v-bind="rect" />
  </svg>
</template>
