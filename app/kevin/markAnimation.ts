import type { PresenceState } from './presence'
import { marks, PIXEL } from './pixels'

/**
 * The choreography of Kevin's mark. The K is made of loose pixels: they come apart and reassemble
 * as a visor (a viewfinder with a pupil). While waiting he runs through a repertoire: he looks around,
 * eats his own cursor, plays pong with his pupil, rolls his eye, lets the cursor run a lap, falls
 * asleep, does a double take, and dances.
 * Everything is computed in viewBox units and snapped to whole units, so it moves smoothly
 * and still lands on the pixel grid.
 */

/** Top-left corner of one 2×2 pixel, in units, relative to the mark's box. */
export interface Cell {
  x: number
  y: number
  /** Side of the pixel in units. Defaults to the mark's pixel. */
  size?: number
}
export interface MarkFrame {
  cells: Cell[]
  /** White square, red pixels. */
  inverted?: boolean
}

const cellsOf = (rows: string[], pixel = PIXEL): Cell[] =>
  rows.flatMap((row, y) => [...row].flatMap((char, x) => (char === 'X' ? [{ x: x * pixel, y: y * pixel }] : [])))
const shift = (cells: Cell[], dx: number, dy: number): Cell[] => cells.map((cell) => ({ ...cell, x: cell.x + dx, y: cell.y + dy }))

const K_ROWS = marks.prompt.rows
const K_CELLS = cellsOf(K_ROWS)
const CURSOR_CELLS = [8, 9, 10].map((column) => ({ x: column * PIXEL, y: 6 * PIXEL }))

// ---- the K ----

const K_ARMS_IN = cellsOf(['XX.....', 'XX..XX.', 'XX.XX..', 'XXXX...', 'XX.XX..', 'XX..XX.', 'XX.....'])
const K_UPPER_IN = cellsOf(['XX.....', 'XX..XX.', 'XX.XX..', 'XXXX...', 'XX.XX..', 'XX..XX.', 'XX...XX'])
const K_LOWER_IN = cellsOf(['XX...XX', 'XX..XX.', 'XX.XX..', 'XXXX...', 'XX.XX..', 'XX..XX.', 'XX.....'])
/** Where the cursor rests: three pixels on the baseline, after the K. */
const CURSOR_X = 8 * PIXEL
const CURSOR_Y = 6 * PIXEL
const cursorAt = (x: number, y: number) => shift(CURSOR_CELLS, x - CURSOR_X, y - CURSOR_Y)
const K_REST = [...K_CELLS, ...CURSOR_CELLS]

// ---- the visor ----

interface VisorPose {
  /** Where the pupil looks, in units from the centre. */
  dot: [number, number]
  /** The brackets follow the look a little: that lag is what reads as an eye turning. */
  frame: [number, number]
  /** Top and bottom brackets closing toward the middle: a blink, or drooping eyelids. */
  squeeze: number
  /** Brackets moving outward (positive) or locking in (negative). */
  spread: number
  /** The left and the right pair of brackets sliding up or down on their own: paddles. */
  left: number
  right: number
}
interface VisorKey extends VisorPose {
  at: number
}

/** Column that centres the 9-cell visor in the 11-cell box of the mark. */
const VISOR_COLUMN = 1
const CORNERS: { cells: [number, number][]; side: [number, number] }[] = [
  { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]], side: [-1, -1] },
  { cells: [[6, 0], [7, 0], [8, 0], [8, 1], [8, 2]], side: [1, -1] },
  { cells: [[0, 6], [1, 6], [2, 6], [0, 5], [0, 4]], side: [-1, 1] },
  { cells: [[6, 6], [7, 6], [8, 6], [8, 5], [8, 4]], side: [1, 1] },
]
const PUPIL: [number, number] = [4, 3]
const EYES_SHUT = 3

function visor(pose: VisorPose): Cell[] {
  const cells = CORNERS.flatMap(({ cells: corner, side: [sx, sy] }) =>
    corner.map(([column, row]) => ({
      x: (column + VISOR_COLUMN) * PIXEL + pose.frame[0] + sx * pose.spread,
      y: row * PIXEL + pose.frame[1] + sy * (pose.spread - pose.squeeze) + (sx < 0 ? pose.left : pose.right),
    })),
  )
  if (pose.squeeze < EYES_SHUT) {
    cells.push({ x: (PUPIL[0] + VISOR_COLUMN) * PIXEL + pose.dot[0], y: PUPIL[1] * PIXEL + pose.dot[1] })
  }
  return cells
}

const REST: VisorPose = { dot: [0, 0], frame: [0, 0], squeeze: 0, spread: 0, left: 0, right: 0 }
const look = (x: number, y: number): VisorPose => ({ ...REST, dot: [x, y], frame: [Math.sign(x), Math.sign(y)] })

// ---- interpolation ----

const easeInOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)
const clamp = (p: number) => Math.min(1, Math.max(0, p))
const mix = (from: number, to: number, p: number) => from + (to - from) * p
/** 0 → 1 between two times, eased. */
const span = (t: number, from: number, to: number) => easeInOut(clamp((t - from) / (to - from)))
const mixPose = (from: VisorPose, to: VisorPose, p: number): VisorPose => ({
  dot: [mix(from.dot[0], to.dot[0], p), mix(from.dot[1], to.dot[1], p)],
  frame: [mix(from.frame[0], to.frame[0], p), mix(from.frame[1], to.frame[1], p)],
  squeeze: mix(from.squeeze, to.squeeze, p),
  spread: mix(from.spread, to.spread, p),
  left: mix(from.left, to.left, p),
  right: mix(from.right, to.right, p),
})

/** The visor pose at `t`, easing between the keys around it. */
function poseAt(keys: VisorKey[], t: number): VisorPose {
  const next = keys.findIndex((key) => key.at > t)
  if (next <= 0) return next === 0 ? keys[0] : keys[keys.length - 1]
  const from = keys[next - 1]
  const to = keys[next]
  return mixPose(from, to, easeInOut((t - from.at) / (to.at - from.at)))
}

const byPosition = (a: Cell, b: Cell) => a.y - b.y || a.x - b.x

/** Every pixel of `from` travels to a pixel of `to`. Extra pixels merge; missing ones split off. */
export function morph(from: Cell[], to: Cell[], progress: number): Cell[] {
  if (!from.length || !to.length) return to
  const source = [...from].sort(byPosition)
  const target = [...to].sort(byPosition)
  const count = Math.max(source.length, target.length)
  const p = easeInOut(clamp(progress))
  return Array.from({ length: count }, (_, index) => {
    const a = source[Math.floor((index * source.length) / count)]
    const b = target[Math.floor((index * target.length) / count)]
    return { x: mix(a.x, b.x, p), y: mix(a.y, b.y, p) }
  })
}

// ---- acts: every one starts and ends at rest, so they chain in any order. Times in milliseconds. ----

interface Act {
  duration: number
  cells: (t: number) => Cell[]
}

const CURSOR_BLINK = 520
const MORPH = 620
const kWithCursor = (t: number) => (Math.floor(t / CURSOR_BLINK) % 2 === 0 ? K_REST : K_CELLS)
const asK = (duration: number): Act => ({ duration, cells: kWithCursor })
const becomeVisor: Act = { duration: MORPH, cells: (t) => morph(K_REST, visor(REST), t / MORPH) }
const becomeK: Act = { duration: MORPH, cells: (t) => morph(visor(REST), K_REST, t / MORPH) }
const keyed = (keys: VisorKey[]): Act => ({ duration: keys[keys.length - 1].at, cells: (t) => visor(poseAt(keys, t)) })

/** Looks left, right and along the diagonals. */
const lookAround = keyed([
  { at: 0, ...REST },
  { at: 350, ...REST },
  { at: 650, ...look(-4, 0) },
  { at: 1300, ...look(-4, 0) },
  { at: 1750, ...look(4, 0) },
  { at: 2450, ...look(4, 0) },
  { at: 2800, ...look(-3, -2) },
  { at: 3300, ...look(-3, -2) },
  { at: 3650, ...look(3, 2) },
  { at: 4100, ...look(3, 2) },
  { at: 4400, ...REST },
])

const blinkTwice = keyed([
  { at: 0, ...REST },
  { at: 200, ...REST },
  { at: 320, ...REST, squeeze: 4 },
  { at: 440, ...REST },
  { at: 650, ...REST },
  { at: 770, ...REST, squeeze: 4 },
  { at: 890, ...REST },
  { at: 1300, ...REST },
])

/** Looks one way, then snaps the other with wide eyes: did I just see that? */
const doubleTake = keyed([
  { at: 0, ...REST },
  { at: 500, ...look(3, 0) },
  { at: 1100, ...look(3, 0) },
  { at: 1210, ...look(-5, 0) },
  { at: 1330, ...look(-5, 0), spread: 1 },
  { at: 1750, ...look(-5, 0), spread: 1 },
  { at: 2200, ...REST },
])

/** Plays pong with himself: the pupil is the ball, the brackets are the paddles. */
const PONG_CROSSING = 560
const pong: Act = {
  duration: PONG_CROSSING * 7,
  cells(t) {
    const fade = Math.min(1, t / 300, (this.duration - t) / 300)
    const side = 1 - Math.abs(((t / PONG_CROSSING + 0.5) % 2) - 1) // 0 at the left paddle, 1 at the right
    const height = 2 * Math.sin(t / 380) * fade
    return visor({ ...REST, dot: [(side * 10 - 5) * fade, height], left: height * (1 - side), right: height * side })
  },
}

/** Rolls his eye all the way round. */
const eyeRoll: Act = {
  duration: 1900,
  cells(t) {
    const p = t / this.duration
    const radius = Math.sin(Math.PI * p)
    const angle = 2 * Math.PI * 1.25 * easeInOut(p) - Math.PI / 2
    const x = 5 * Math.cos(angle) * radius
    const y = 2.5 * Math.sin(angle) * radius
    return visor({ ...REST, dot: [x, y], frame: [x / 5, y / 2.5] })
  },
}

/** Dozes off, snores two z's into the empty corner of the square, and wakes with a start. */
const Z = ['XX.', '.X.', '.XX']
const snore = (t: number, from: number, pixel: number): Cell[] => {
  const p = (t - from) / 1000
  if (p < 0 || p > 1) return []
  return shift(cellsOf(Z, pixel), 16 + 5 * p, -1 - 12 * p).map((cell) => ({ ...cell, size: pixel }))
}
const SLEEP_KEYS: VisorKey[] = [
  { at: 0, ...REST },
  { at: 1200, ...REST, squeeze: 1.4, dot: [0, 1], frame: [0, 1] },
  { at: 1500, ...REST, squeeze: 0.6, dot: [0, 0], frame: [0, 0] },
  { at: 2600, ...REST, squeeze: 3.4, dot: [0, 2], frame: [0, 1] },
  { at: 3300, ...REST, squeeze: 3.4, frame: [0, 2] },
  { at: 4000, ...REST, squeeze: 3.4, frame: [0, 1] },
  { at: 4700, ...REST, squeeze: 3.4, frame: [0, 2] },
  { at: 4780, ...REST, spread: 2, frame: [0, -1] },
  { at: 5100, ...REST, spread: 2, frame: [0, -1] },
  { at: 5500, ...REST },
]
const sleep: Act = {
  duration: 5500,
  cells: (t) => [...visor(poseAt(SLEEP_KEYS, t)), ...snore(t, 2900, 1), ...snore(t, 3600, PIXEL)],
}

/** The cursor wanders too close and the K eats it, chews, and burps it back into place. */
const CHEW = 150
const eatTheCursor: Act = {
  duration: 3100,
  cells(t) {
    if (t < 750) return [...K_CELLS, ...cursorAt(mix(CURSOR_X, 12, span(t, 0, 750)), CURSOR_Y)]
    if (t < 1800) return Math.floor((t - 750) / CHEW) % 2 === 0 ? K_ARMS_IN : K_CELLS
    if (t < 2150) return K_CELLS
    const out = span(t, 2150, 2500)
    const hop = Math.sin(Math.PI * clamp((t - 2150) / 350)) * 6
    return [...K_CELLS, ...cursorAt(mix(12, CURSOR_X, out), CURSOR_Y - hop)]
  },
}

/** The cursor runs off the right edge and comes back round from the left. The K hops to let it under. */
const cursorLap: Act = {
  duration: 3300,
  cells(t) {
    const x = t < 1100 ? mix(CURSOR_X, 30, span(t, 200, 1100)) : mix(-16, CURSOR_X, span(t, 1300, 2700))
    const underTheK = t > 1300 && x > -6 && x < 12
    return [...shift(K_CELLS, 0, underTheK ? -PIXEL : 0), ...(t > 1100 && t < 1300 ? [] : cursorAt(x, CURSOR_Y))]
  },
}

/** A little dance: the K hops and swings its arms, the cursor hops on the off beat. */
const BEAT = 280
const dance: Act = {
  duration: BEAT * 8,
  cells(t) {
    const beat = Math.floor(t / BEAT)
    const up = beat % 2 === 0
    const arms = [K_UPPER_IN, K_LOWER_IN][Math.floor(beat / 2) % 2]
    return [...shift(arms, 0, up ? -PIXEL : 0), ...cursorAt(CURSOR_X, up ? CURSOR_Y : CURSOR_Y - PIXEL)]
  },
}

/** What he does while waiting, in order, and then again. Stretches as a plain K in between. */
const repertoire: Act[] = [
  asK(2400), becomeVisor, lookAround, blinkTwice, becomeK,
  asK(2000), eatTheCursor,
  asK(1800), becomeVisor, pong, eyeRoll, becomeK,
  asK(2200), cursorLap,
  asK(1600), becomeVisor, sleep, doubleTake, becomeK,
  asK(1800), dance, asK(1000),
]
const REPERTOIRE_LENGTH = repertoire.reduce((total, act) => total + act.duration, 0)

function idle(t: number): MarkFrame {
  let rest = t
  for (const act of repertoire) {
    if (rest < act.duration) return { cells: act.cells(rest) }
    rest -= act.duration
  }
  return { cells: K_REST }
}

// You are typing: the visor looks down at the input and follows along.
const LISTEN: VisorKey[] = [
  { at: 0, ...look(-2, 2) },
  { at: 700, ...look(2, 2) },
  { at: 1400, ...look(-2, 2) },
]
// Working: the pupil sweeps side to side and the brackets breathe out and in.
const ANALYZE: VisorKey[] = [
  { at: 0, ...look(-5, 0), spread: 0 },
  { at: 450, ...look(5, 0), spread: 1 },
  { at: 900, ...look(-5, 0), spread: 0 },
]
// Found something: the brackets lock onto the pupil and the square flashes.
const ALERT: VisorKey[] = [
  { at: 0, ...REST, spread: 1 },
  { at: 160, ...REST, spread: -2 },
  { at: 480, ...REST, spread: -2 },
]
const ALERT_FLASH = 160

const timelines: Record<PresenceState, { period: number; frame: (t: number) => MarkFrame }> = {
  idle: { period: REPERTOIRE_LENGTH, frame: idle },
  listening: { period: 1400, frame: (t) => ({ cells: visor(poseAt(LISTEN, t)) }) },
  analyzing: { period: 900, frame: (t) => ({ cells: visor(poseAt(ANALYZE, t)) }) },
  alert: { period: 480, frame: (t) => ({ cells: visor(poseAt(ALERT, t)), inverted: Math.floor(t / ALERT_FLASH) % 2 === 1 }) },
}

/** How long the pixels take to rearrange when Kevin changes state. */
export const STATE_CHANGE = 360

/** The frame for a state, `elapsed` ms after it began. */
export function frameAt(state: PresenceState, elapsed: number): MarkFrame {
  const timeline = timelines[state]
  return timeline.frame(elapsed % timeline.period)
}

/** The still mark: the K and its cursor. */
export const stillCells: Cell[] = K_REST
export const cellsOfMark = (rows: string[]) => cellsOf(rows)
