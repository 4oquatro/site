import { copyFileSync, writeFileSync } from 'node:fs'
import type { Nitro } from 'nitropack'
import { SITE_URL } from '../shared/blog'
import { livePosts } from './posts'

/**
 * What search engines and AI assistants read to find the pages: sitemap.xml, feed.xml and llms.txt.
 * All three are written from the pages the build actually produced, so they cannot list a page that does not exist
 * or miss one that does. A page marked noindex stays out.
 */
interface Page {
  path: string
  title: string
  description: string
  modified: string
}

const escapeXml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const unescapeHtml = (text: string) => text.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const meta = (html: string, name: string) => unescapeHtml(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`).exec(html)?.[1] ?? '')

function sitemap(pages: Page[]) {
  // lastmod only where it is true: posts, from their own dates.
  const urls = pages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc>${page.modified ? `<lastmod>${page.modified}</lastmod>` : ''}</url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

/** The newest posts, for readers and for whoever syndicates them. */
function feed() {
  const items = livePosts().slice(0, 30).map(
    (post) =>
      `    <item>\n      <title>${escapeXml(post.title)}</title>\n      <link>${SITE_URL}/blog/${post.slug}</link>\n      <guid>${SITE_URL}/blog/${post.slug}</guid>\n      <pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>\n      <description>${escapeXml(post.description)}</description>\n    </item>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Blog da 4o4</title>\n    <link>${SITE_URL}/blog</link>\n    <description>Segurança para donos de empresa, sem jargão.</description>\n    <language>pt-BR</language>\n${items.join('\n')}\n  </channel>\n</rss>\n`
}

/** The site as a short Markdown index, in the llmstxt.org format, for AI assistants that look for it. */
function llms(pages: Page[]) {
  const line = (page: Page) => `- [${page.title.replace(/ — 4o4$/, '')}](${SITE_URL}${page.path}): ${page.description}`
  const group = (title: string, belongs: (path: string) => boolean) => {
    const lines = pages.filter((page) => belongs(page.path)).map(line)
    return lines.length ? `## ${title}\n\n${lines.join('\n')}\n` : ''
  }
  const isPost = (path: string) => /^\/blog\/[^/]+$/.test(path)
  return [
    '# 4o4\n',
    '> Consultoria de cibersegurança para pequenas e médias empresas no Brasil. A entrada é o Raio-X, uma conversa de 30 minutos sem custo; depois vêm o Diagnóstico, de escopo e preço fechados, e o Programa. O Kevin é o assistente de cibersegurança com inteligência artificial da 4o4.\n',
    group('Serviço', (path) => ['/', '/kevin', '/conversa'].includes(path)),
    group('Por setor', (path) => path.startsWith('/para/')),
    group('Blog', isPost),
    group('Opcional', (path) => path === '/blog' || path === '/privacidade'),
  ].filter(Boolean).join('\n')
}

export function indexing(nitro: Nitro) {
  const pages: Page[] = []
  nitro.hooks.hook('prerender:generate', (route) => {
    const html = route.contents ?? ''
    if (route.error || !route.fileName?.endsWith('.html') || /\/(200|404)\.html$/.test(route.fileName) || !html.includes('<link rel="canonical"')) return
    pages.push({ path: route.route, title: unescapeHtml(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? ''), description: meta(html, 'description'), modified: meta(html, 'article:modified_time') })
  })
  nitro.hooks.hook('prerender:done', () => {
    if (!pages.length) return
    pages.sort((a, b) => a.path.localeCompare(b.path))
    const write = (file: string, text: string) => writeFileSync(`${nitro.options.output.publicDir}/${file}`, text)
    write('sitemap.xml', sitemap(pages))
    write('feed.xml', feed())
    write('llms.txt', llms(pages))
    // Static hosts answer an unknown address with 404.html. Nuxt writes an empty shell there; this is the page itself.
    copyFileSync(`${nitro.options.output.publicDir}/404/index.html`, `${nitro.options.output.publicDir}/404.html`)
  })
}
