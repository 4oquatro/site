/** What the build and the pages both know about a post. No file access here: this runs in the browser too. */

/** The public address of the site. Canonical links, the sitemap, the feed and structured data are built from it. */
export const SITE_URL = 'https://4o4.com.br'

export const kindLabels = { artigo: 'Artigo', noticia: 'Notícia' } as const
/** The themes of the blog. Each has a page at /blog/tema/<key>. To add one, add a line here. */
export const categoryLabels = { golpes: 'Golpes', acessos: 'Senhas e acessos', dados: 'Dados', continuidade: 'Backup e retomada' } as const

export type Kind = keyof typeof kindLabels
export type Category = keyof typeof categoryLabels

export interface Post {
  /** The file name. It is the address, and never changes after publishing. */
  slug: string
  title: string
  description: string
  /** YYYY-MM-DD. A date in the future keeps the post out until a build runs on that day. */
  date: string
  /** YYYY-MM-DD of the last real change to the text. Equal to `date` when there was none. */
  updated: string
  /** An article explains something that stays true; a piece of news reports something that happened, and names its source. */
  kind: Kind
  category: Category
  /** Sector pages (/para/<sector>) that show this post. */
  sectors: string[]
  /** Address of the source. Required for news. */
  source: string
  /** Name of the outlet, shown as the link. Without it the page shows the address's host. */
  sourceName: string
  /** Shown on the first page. */
  featured: boolean
  /** Not published. Seen only while developing. */
  draft: boolean
}

const DAY = /^\d{4}-\d{2}-\d{2}$/
const list = (text = '') => text.split(',').map((item) => item.trim()).filter(Boolean)

/**
 * Reads one post: a header between `---` lines with `key: value` pairs, then Markdown.
 * Returns the problems found instead of guessing, so a post written by a person or by an automation
 * either is published right or stops the build with a sentence saying what to fix.
 */
export function readPost(code: string, slug: string, knownSectors: string[]): { problems: string[]; post?: Post; body?: string } {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(code)
  if (!match) return { problems: ['missing the header between --- lines'] }
  const fields: Record<string, string> = Object.fromEntries(
    match[1]!.split('\n').filter(Boolean).map((line) => {
      const at = line.indexOf(':')
      return [line.slice(0, at).trim(), line.slice(at + 1).trim()]
    }),
  )
  const kind = fields.kind ?? 'artigo'
  const sectors = list(fields.sectors)
  const problems = [
    ...(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ? [] : ['the file name must be lower case, without accents, with hyphens']),
    ...['title', 'description', 'date', 'category'].filter((key) => !fields[key]).map((key) => `missing "${key}" in the header`),
    ...['date', 'updated'].filter((key) => fields[key] && !DAY.test(fields[key])).map((key) => `"${key}" must be YYYY-MM-DD`),
    ...(fields.updated && fields.date && fields.updated < fields.date ? ['"updated" cannot be before "date"'] : []),
    ...(kind in kindLabels ? [] : [`"kind" must be ${Object.keys(kindLabels).join(' or ')}`]),
    ...(!fields.category || fields.category in categoryLabels ? [] : [`"category" must be one of: ${Object.keys(categoryLabels).join(', ')}`]),
    ...sectors.filter((sector) => !knownSectors.includes(sector)).map((sector) => `there is no sector "${sector}" (existing: ${knownSectors.join(', ')})`),
    ...(kind === 'noticia' && !/^https:\/\//.test(fields.source ?? '') ? ['a "noticia" needs "source" with the https address of the source'] : []),
    ...((fields.description ?? '').length > 200 ? ['"description" is over 200 characters'] : []),
  ]
  if (problems.length) return { problems }
  return {
    problems,
    body: match[2],
    post: {
      slug,
      title: fields.title!,
      description: fields.description!,
      date: fields.date!,
      updated: fields.updated ?? fields.date!,
      kind: kind as Kind,
      category: fields.category as Category,
      sectors,
      source: fields.source ?? '',
      sourceName: fields.sourceName ?? (fields.source ? new URL(fields.source).hostname.replace(/^www\./, '') : ''),
      featured: fields.featured === 'true',
      draft: fields.draft === 'true',
    },
  }
}

/** Today in Brazil, YYYY-MM-DD. */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date())
/** Published: not a draft, and its day has come. */
export const isLive = (post: Post) => !post.draft && post.date <= today()
