declare module '#app' {
  interface PageMeta {
    /** The page opens on the red stage: the header is drawn for it. */
    red?: boolean
  }
}

declare module '*.md' {
  const post: import('#shared/blog').Post | null
  export default post
}

export {}
