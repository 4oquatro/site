/**
 * Kevin's marks as pixel maps, in the grid language of the 4o4 logo:
 * a 40×40 square with white pixel art anchored at the bottom right.
 * One map cell = PIXEL × PIXEL units of the viewBox.
 */
export const PIXEL = 2
export const VIEWBOX = 40
const MARGIN = 4

export interface PixelRect {
  x: number
  y: number
  width: number
  height: number
}

export interface PixelMark {
  id: 'prompt' | 'eye' | 'k' | 'visor'
  name: string
  idea: string
  rows: string[]
}

export const marks: Record<PixelMark['id'], PixelMark> = {
  prompt: {
    id: 'prompt',
    name: 'K com cursor',
    idea: 'O Kevin é um agente e tudo começa num campo de texto. O cursor depois do K é ele esperando você. A marca é viva: os pixels do K se soltam e montam um visor que olha ao redor, pisca e volta a ser K.',
    rows: ['XX...XX....', 'XX..XX.....', 'XX.XX......', 'XXXX.......', 'XX.XX......', 'XX..XX.....', 'XX...XX....'],
  },
  eye: {
    id: 'eye',
    name: 'Sentinela',
    idea: 'Um olho que nunca fecha por muito tempo. A pupila se move: é o indicador de presença do Kevin.',
    rows: ['....XXXX....', '..XXXXXXXX..', '.XXX....XXX.', 'XXXX.XX.XXXX', '.XXX....XXX.', '..XXXXXXXX..', '....XXXX....'],
  },
  k: {
    id: 'k',
    name: 'K',
    idea: 'O parente mais direto do 404: a inicial no mesmo traço de pixel.',
    rows: ['XX...XX', 'XX..XX.', 'XX.XX..', 'XXXX...', 'XX.XX..', 'XX..XX.', 'XX...XX'],
  },
  visor: {
    id: 'visor',
    name: 'Visor',
    idea: 'Uma mira com o alvo no centro: o Kevin enquadra a ameaça.',
    rows: ['XXX...XXX', 'X.......X', 'X.......X', '....X....', 'X.......X', 'X.......X', 'XXX...XXX'],
  },
}

/** Top-left corner that anchors a map to the bottom right of the square. */
export function origin(rows: string[]) {
  return { x: VIEWBOX - MARGIN - rows[0].length * PIXEL, y: VIEWBOX - MARGIN - rows.length * PIXEL }
}

/** One rect per horizontal run of filled cells. */
export function toRects(rows: string[]): PixelRect[] {
  const rects: PixelRect[] = []
  rows.forEach((row, y) => {
    for (const run of row.matchAll(/X+/g)) {
      rects.push({ x: run.index * PIXEL, y: y * PIXEL, width: run[0].length * PIXEL, height: PIXEL })
    }
  })
  return rects
}

/** Status glyphs, drawn in the same grid. Status is always glyph + word, never colour alone. */
export const glyphs = {
  success: ['.......', '......X', '.....XX', 'X...XX.', 'XX.XX..', '.XXX...', '..X....'],
  warning: ['..XXX..', '..XXX..', '..XXX..', '..XXX..', '.......', '..XXX..', '..XXX..'],
  danger: ['XX...XX', 'XXX.XXX', '.XXXXX.', '..XXX..', '.XXXXX.', 'XXX.XXX', 'XX...XX'],
  neutral: ['.......', '.......', '..XXX..', '..XXX..', '..XXX..', '.......', '.......'],
} as const
export const GLYPH_SIZE = 7 * PIXEL

/**
 * Digits for the score, built like the numerals in the 4o4 logo: three blocks wide,
 * straight strokes only, no diagonals. The logo's own 4 and 0 are the top three rows of these.
 */
export const DIGIT_COLUMNS = 3
export const digits: Record<string, string[]> = {
  '0': ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'],
  '1': ['XX.', '.X.', '.X.', '.X.', 'XXX'],
  '2': ['XXX', '..X', 'XXX', 'X..', 'XXX'],
  '3': ['XXX', '..X', 'XXX', '..X', 'XXX'],
  '4': ['X.X', 'X.X', 'XXX', '..X', '..X'],
  '5': ['XXX', 'X..', 'XXX', '..X', 'XXX'],
  '6': ['XXX', 'X..', 'XXX', 'X.X', 'XXX'],
  '7': ['XXX', '..X', '..X', '..X', '..X'],
  '8': ['XXX', 'X.X', 'XXX', 'X.X', 'XXX'],
  '9': ['XXX', 'X.X', 'XXX', '..X', 'XXX'],
}
