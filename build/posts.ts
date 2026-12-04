import { readdirSync, readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { marked } from 'marked'
import { isLive, readPost, type Post } from '../shared/blog'

/** Build side of the blog: reads the Markdown files. Never reaches the browser. */
const POSTS_DIR = fileURLToPath(new URL('../content/blog', import.meta.url))
const SECTORS_DIR = fileURLToPath(new URL('../app/sectors', import.meta.url))

/** One sector page per file in app/sectors. */
export const sectorSlugs = () => readdirSync(SECTORS_DIR).filter((file) => file.endsWith('.ts') && file !== 'index.ts').map((file) => file.replace(/\.ts$/, ''))

const slugOf = (file: string) => basename(file, '.md')
const isPost = (file: string) => file.endsWith('.md') && file.replace(/\\/g, '/').includes('/content/blog/2')

/** Every post, checked. Any problem stops the build with the file and what to fix. */
export function allPosts(): Post[] {
  const sectors = sectorSlugs()
  const files = (readdirSync(POSTS_DIR, { recursive: true }) as string[]).filter((file) => isPost(`${POSTS_DIR}/${file}`))
  const posts = files.map((file) => {
    const { problems, post } = readPost(readFileSync(`${POSTS_DIR}/${file}`, 'utf8'), slugOf(file), sectors)
    if (!post) throw new Error(`content/blog/${file}: ${problems.join('; ')}`)
    return post
  })
  const repeated = posts.map((post) => post.slug).find((slug, at, slugs) => slugs.indexOf(slug) !== at)
  if (repeated) throw new Error(`Two posts share the file name ${repeated}.md. The name is the address and must be unique.`)
  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

export const livePosts = () => allPosts().filter(isLive)

/**
 * Turns a post into modules, at build time: no Markdown parser reaches the browser.
 * `file.md` is the header (what lists need); `file.md?body` is the HTML (loaded only by the post's page).
 * A post that is not published yet becomes nothing in a production build, so a draft never leaves in the files.
 * `virtual:posts` is the list the site imports: only the posts that are shown, so not even the file name of a draft
 * or of a scheduled post reaches the published JavaScript.
 */
const LIST = 'virtual:posts'

export function articles(dev: boolean): Plugin {
  return {
    name: '4o4-articles',
    buildStart: () => void allPosts(),
    resolveId: (id) => (id === LIST ? `\0${LIST}` : undefined),
    // In development a post file added or removed rebuilds the list.
    configureServer(server) {
      const refresh = (file: string) => {
        if (!isPost(file)) return
        for (const environment of Object.values(server.environments)) {
          const list = environment.moduleGraph.getModuleById(`\0${LIST}`)
          if (list) environment.moduleGraph.invalidateModule(list)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
    },
    load(id) {
      if (id !== `\0${LIST}`) return
      const files = (readdirSync(POSTS_DIR, { recursive: true }) as string[])
        .map((file) => `${POSTS_DIR}/${file}`.replace(/\\/g, '/'))
        .filter((file) => isPost(file) && (dev || isLive(readPost(readFileSync(file, 'utf8'), slugOf(file), sectorSlugs()).post!)))
      return [
        ...files.map((file, at) => `import header${at} from ${JSON.stringify(file)}`),
        `export const headers = [${files.map((_, at) => `header${at}`).join(', ')}]`,
        `export const bodies = {${files.map((file) => `${JSON.stringify(slugOf(file))}: () => import(${JSON.stringify(`${file}?body`)}).then((module) => module.default)`).join(', ')}}`,
      ].join('\n')
    },
    transform(code, id) {
      const [file, query] = id.split('?') as [string, string | undefined]
      if (!isPost(file)) return
      const { problems, post, body } = readPost(code, slugOf(file), sectorSlugs())
      if (!post) return this.error(`${file}: ${problems.join('; ')}`)
      const shown = dev || isLive(post)
      if (query?.includes('body')) return { code: `export default ${JSON.stringify(shown ? marked.parse(body ?? '', { async: false }) : '')}`, map: null }
      return { code: `export default ${JSON.stringify(shown ? post : null)}`, map: null }
    },
  }
}
