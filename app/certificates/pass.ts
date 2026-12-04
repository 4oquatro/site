import type { CertificateType } from '.'

/**
 * What the paper pass prints for each certificate: the colour of its band (the ladder chosen for the badges:
 * red, wine, black), the word on it and the emblem of its seal, on a 13×13 grid. Copied from ../selos/badge.ts, outside this project.
 */
export const passes: Record<CertificateType, { band: string; word: string; mark: string[] }> = {
  pessoa: {
    band: '#bf0013',
    word: 'PESSOAL',
    mark: ['.............', '......X......', '....XXXXX....', '..XXXXXXXXX..', 'XXXXXXXXXXXXX', '..XXXXXXXXX.X', '....XXXXX...X', '...X.....X..X', '...XXXXXXX..X', '...XXXXXXX.XX', '....XXXXX..XX', '.............', '.............'],
  },
  time: {
    band: '#5c0a12',
    word: 'TIME',
    mark: ['.............', '.....XXX.....', '.....XXX.....', '.XX..XXX..XX.', '.XX.......XX.', '....XXXXX....', 'XXX.XXXXX.XXX', 'XXX.XXXXX.XXX', 'XXX.XXXXX.XXX', 'XXX.XXXXX.XXX', 'XXX.XXXXX.XXX', 'XXX.XXXXX.XXX', '.............'],
  },
  programa: {
    band: '#0e0e10',
    word: 'EMPRESA',
    mark: ['XXXXXXXXXXXXX', 'XXXXXXXXXXXXX', 'XX.........XX', 'XX.......X.XX', 'XX......XX.XX', 'XX.X...XX..XX', 'XX.XX.XX...XX', 'XX..XXX....XX', '.XX..X....XX.', '..XX.....XX..', '...XX...XX...', '....XX.XX....', '.....XXX.....'],
  },
}
/** 4o4 in the proportions of the logo. */
export const NUMERALS = ['X.X.XXX.X.X', 'XXX.X.X.XXX', '..X.XXX...X']
