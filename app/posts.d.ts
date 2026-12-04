// The list of posts written by the build (build/posts.ts). No import or export here, so this declares the module.
declare module 'virtual:posts' {
  /** Header of each post that is shown. */
  export const headers: (import('#shared/blog').Post | null)[]
  /** The HTML of each post, by slug, loaded on demand. */
  export const bodies: Record<string, () => Promise<string>>
}
