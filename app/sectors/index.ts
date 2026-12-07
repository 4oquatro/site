import type { DemoAnswer } from '@/kevin/demo'
import type { Card } from '@/seo'

/**
 * A page of the site written for one line of business. One file per sector in this folder; the file name is the address
 * (/para/<file>). Everything that names the sector lives in the file. What the 4o4 sells is the same on every page.
 */
export interface Sector {
  /** "contabilidades", "clínicas": how the sector is called in a sentence, lower case, plural. */
  name: string
  /** What search engines and shared links show. */
  title: string
  description: string
  /** The sector's own card for a pasted link. Leave out to show the site's. */
  card?: Card
  /** First screen. */
  headline: string
  lead: string
  /** The worries of this kind of company. Written, but shown nowhere since the passing band left the pages. */
  pains: string[]
  /** What this kind of company holds that others want. */
  stakesTitle: string
  stakes: { title: string; detail: string }[]
  /** How it usually goes wrong here. */
  scams: { title: string; detail: string }[]
  /** What the 4o4 looks at first in a company like this. */
  focus: string[]
  /** What the miniature of Kevin would answer on this page. Written, but shown nowhere since the demonstration left the sector pages. */
  questions: { question: string; answer: DemoAnswer }[]
  doubts: { say: string; answer: string }[]
  /** A sum the visitor does with their own numbers. Leave out to show none. On test. */
  stopCost?: { title: string; unit: string; units: number; value: number }
  /** Real work done for a real company of this sector, told with its consent. Empty shows nothing: never invent one. */
  cases: { title: string; what: string; result: string }[]
}

const files = import.meta.glob<{ default: Sector }>(['./*.ts', '!./index.ts'], { eager: true })

export const sectors = Object.entries(files).map(([path, file]) => ({ slug: path.replace(/^.*\/|\.ts$/g, ''), ...file.default }))
export const findSector = (slug: string) => sectors.find((sector) => sector.slug === slug)
