<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import type { CertificateType } from '@/certificates'
import { passes } from '@/certificates/pass'
import PassCard from './PassCard.vue'

/**
 * A pass hanging from its strap, moving the way a conference badge does: the strap is a rope fixed at the top,
 * the pass a weight on its end. Grab the pass, drag it and let go: it swings back, spins with the throw and settles face forward.
 *
 * The rope is LINKS segments; the pass's centre hangs HANG below the rope's end. Positions are advanced by Verlet
 * integration (the speed is the difference from the last position), then the lengths are put back.
 */
const props = withDefaults(defineProps<{ type: CertificateType; holder: string; validity: string; code: string; example?: boolean; standing?: boolean }>(), { standing: true })
const id = useId()
const stage = ref<HTMLElement>()
const hang = ref<HTMLElement>()
const band = ref<SVGPathElement>()
const held = ref(false)

const LINKS = 4
const LINK = 36
const HANG = 172
const GRAVITY = 0.6
const DRAG = 0.985
type Point = { x: number; y: number; px: number; py: number }
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

let frame = 0
let watcher: IntersectionObserver | undefined
let grab: (event: PointerEvent) => void = () => {}
let drag: (event: PointerEvent) => void = () => {}
const release = () => (held.value = false)

onMounted(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const anchor = () => stage.value!.clientWidth / 2
  const rope: Point[] = Array.from({ length: LINKS + 1 }, (_, at) => ({ x: anchor(), y: at * LINK, px: anchor(), py: at * LINK }))
  const end = rope[LINKS]!
  const body: Point = { x: anchor(), y: LINKS * LINK + HANG, px: anchor(), py: LINKS * LINK + HANG }
  // It arrives swinging.
  if (!still) body.px -= 6
  const offset = { x: 0, y: 0 }
  const target = { x: 0, y: 0 }
  let yaw = 0
  let yawSpeed = 0
  let pitch = 0

  const local = (event: PointerEvent) => {
    const box = stage.value!.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }
  grab = (event) => {
    const point = local(event)
    held.value = true
    offset.x = point.x - body.x
    offset.y = point.y - body.y
    target.x = body.x
    target.y = body.y
    hang.value!.setPointerCapture(event.pointerId)
  }
  drag = (event) => {
    if (!held.value) return
    const point = local(event)
    target.x = point.x - offset.x
    target.y = point.y - offset.y
  }

  function pull(a: Point, b: Point, length: number, shareA: number, shareB: number, exact: boolean) {
    const dx = b.x - a.x
    const dy = b.y - a.y
    const distance = Math.hypot(dx, dy) || 0.0001
    if (!exact && distance <= length) return
    const excess = (distance - length) / distance
    a.x += dx * excess * shareA
    a.y += dy * excess * shareA
    b.x -= dx * excess * shareB
    b.y -= dy * excess * shareB
  }

  function step() {
    const ax = anchor()
    rope[0]!.x = rope[0]!.px = ax
    for (const point of [...rope.slice(1), body]) {
      const vx = (point.x - point.px) * DRAG
      const vy = (point.y - point.py) * DRAG
      point.px = point.x
      point.py = point.y
      point.x += vx
      point.y += vy + GRAVITY
    }
    if (held.value) {
      // The hand cannot take the pass further than the strap reaches.
      const reach = LINKS * LINK + HANG
      const dx = target.x - ax
      const far = Math.hypot(dx, target.y)
      const scale = far > reach ? reach / far : 1
      body.x = ax + dx * scale
      body.y = target.y * scale
    }
    for (let pass = 0; pass < 16; pass++) {
      for (let at = 0; at < LINKS; at++) pull(rope[at]!, rope[at + 1]!, LINK, at === 0 ? 0 : 0.5, at === 0 ? 1 : 0.5, false)
      // The pass is much heavier than the strap, and immovable while held.
      pull(end, body, HANG, held.value ? 1 : 0.9, held.value ? 0 : 0.1, true)
    }

    const lean = (Math.atan2(body.x - end.x, body.y - end.y) * 180) / Math.PI
    // A sideways throw spins the pass; a spring brings it round to face the front again.
    const off = ((((yaw + 180) % 360) + 360) % 360) - 180
    yawSpeed = (yawSpeed + clamp(body.x - body.px, 24) * 0.07 - off * 0.03) * 0.93
    yaw += yawSpeed
    pitch += (clamp(-(body.y - body.py) * 1.4, 24) - pitch) * 0.12
    hang.value!.style.transform = `translate(${(end.x - ax).toFixed(1)}px,${(end.y - LINKS * LINK).toFixed(1)}px) rotateZ(${(-lean).toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) rotateX(${pitch.toFixed(2)}deg)`

    // The strap: a smooth line through the rope's points.
    let d = `M${rope[0]!.x.toFixed(1)} ${rope[0]!.y.toFixed(1)}`
    for (let at = 1; at < LINKS; at++) d += ` Q${rope[at]!.x.toFixed(1)} ${rope[at]!.y.toFixed(1)} ${((rope[at]!.x + rope[at + 1]!.x) / 2).toFixed(1)} ${((rope[at]!.y + rope[at + 1]!.y) / 2).toFixed(1)}`
    band.value!.setAttribute('d', `${d} L${end.x.toFixed(1)} ${(end.y + 6).toFixed(1)}`)
    frame = requestAnimationFrame(step)
  }
  // Only while it is on screen.
  watcher = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry?.isIntersecting) frame = requestAnimationFrame(step)
  })
  watcher.observe(stage.value!)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  watcher?.disconnect()
})
</script>

<template>
  <div ref="stage" class="stage" :style="{ '--band': !standing ? '#8e8e93' : passes[props.type].band === '#0e0e10' ? '#bf0013' : passes[props.type].band }">
    <svg class="strap" aria-hidden="true">
      <path :id="id" ref="band" class="band" />
      <text dy="3.5"><textPath :href="`#${id}`" startOffset="8">404 · 404 · 404 · 404 · 404 · 404 · 404 · 404</textPath></text>
    </svg>
    <div ref="hang" class="hang" :class="{ held }" @pointerdown="grab" @pointermove="drag" @pointerup="release" @pointercancel="release">
      <PassCard v-bind="props" />
    </div>
  </div>
</template>

<style scoped>
/* The strap is fixed to the rule at the top of the stage. */
.stage {
  position: relative;
  height: 500px;
  border-top: 2px solid var(--color-fg, currentColor);
  perspective: 1100px;
  user-select: none;
}
.strap {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.band {
  fill: none;
  stroke: var(--band);
  stroke-width: 20;
  stroke-linejoin: round;
}
.strap text {
  fill: #fff;
  font: 700 10px var(--font-mono, ui-monospace, monospace);
  letter-spacing: 0.08em;
}
/* At rest, before the script runs: straight down from the middle. */
.hang {
  position: absolute;
  top: 144px;
  left: 50%;
  margin-left: -110px;
  transform-origin: 50% 0;
  transform-style: preserve-3d;
  cursor: grab;
  touch-action: none;
  will-change: transform;
}
.hang.held {
  cursor: grabbing;
}
</style>
