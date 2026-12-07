import { useHead } from '#imports'
import { SITE_URL } from '#shared/blog'

export { SITE_URL }
const SITE_NAME = '4o4'

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.svg`,
  description: 'Consultoria de cibersegurança para pequenas e médias empresas.',
}

/** The card a pasted link shows: a 1200×630 PNG in `public`, and its words for whoever cannot see it. A page without its own shows the site's. */
export interface Card {
  file: string
  alt: string
}
const SITE_CARD: Card = { file: 'og.png', alt: '4o4. Veja por onde um golpe pode entrar na sua empresa. Cibersegurança para empresas de 20 a 150 pessoas.' }

/**
 * What a search engine and a shared link read about a page: title, description, its one true address,
 * and, when given, structured data. Every page calls this once.
 */
export function usePage(page: { title: string; description: string; path: string; type?: 'website' | 'article'; published?: string; modified?: string; data?: object[]; index?: boolean; card?: Card }) {
  const url = `${SITE_URL}${page.path}`
  const card = page.card ?? SITE_CARD
  useHead({
    title: page.title,
    meta: [
      { name: 'description', content: page.description },
      { name: 'robots', content: page.index === false ? 'noindex' : 'index, follow' },
      { property: 'og:type', content: page.type ?? 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:url', content: url },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:image', content: `${SITE_URL}/${card.file}` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: card.alt },
      { name: 'twitter:card', content: 'summary_large_image' },
      ...(page.published ? [{ property: 'article:published_time', content: page.published }, { property: 'article:modified_time', content: page.modified ?? page.published }] : []),
    ],
    link: [
      { rel: 'alternate', type: 'application/rss+xml', title: 'Blog da 4o4', href: `${SITE_URL}/feed.xml` },
      ...(page.index === false ? [] : [{ rel: 'canonical' as const, href: url }]),
    ],
    script: page.data ? [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': page.data }) }] : [],
  })
}
