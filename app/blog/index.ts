import type { Post } from '#shared/blog'
// Written by the build (build/posts.ts): only the posts that are shown.
import { bodies, headers } from 'virtual:posts'

export { categoryLabels, kindLabels, type Category, type Kind, type Post } from '#shared/blog'

/**
 * The published posts, newest first. One Markdown file per post in content/blog/<year>/<month>; the file name is the address.
 * Only the headers are loaded here. The text of a post is loaded by its own page (`postBody`).
 */
export const posts: Post[] = headers
  .filter((post) => post !== null)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export const findPost = (slug: string) => posts.find((post) => post.slug === slug)
/** The HTML of a post. */
export const postBody = (slug: string) => bodies[slug]?.() ?? Promise.resolve('')

/** What the first page shows: the posts marked `featured`, or the newest ones while none is marked. */
export const featuredPosts = (count: number) => (posts.some((post) => post.featured) ? posts.filter((post) => post.featured) : posts).slice(0, count)

/** The lists of the blog: everything, the news, and one per theme. `topic` is the last part of /blog/tema/<topic>. */
export const postsOf = (topic: string) => (!topic ? posts : topic === 'noticias' ? posts.filter((post) => post.kind === 'noticia') : posts.filter((post) => post.category === topic))
export const PAGE_SIZE = 12

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
/** "02 dez 2026". Written by hand so the built HTML and the browser always agree. */
export function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`
}
