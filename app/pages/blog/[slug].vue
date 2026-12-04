<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft } from 'lucide-vue-next'
import { RouterLink, useRoute } from 'vue-router'
import { categoryLabels, findPost, formatDate, kindLabels, postBody, posts } from '@/blog'
import NextStep from '@/components/NextStep.vue'
import PostList from '@/components/PostList.vue'
import { organization, SITE_URL, usePage } from '@/seo'
import NotFound from '@/components/NotFound.vue'

const route = useRoute()
const post = computed(() => findPost(String(route.params.slug)))
// Same theme first, then the newest.
const others = computed(() => {
  const rest = posts.filter((other) => other.slug !== post.value?.slug)
  return [...rest.filter((other) => other.category === post.value?.category), ...rest.filter((other) => other.category !== post.value?.category)].slice(0, 2)
})
// The text is its own file, loaded with the page: the lists of the blog never carry it.
const html = post.value ? await postBody(post.value.slug) : ''

if (post.value) {
  const url = `${SITE_URL}/blog/${post.value.slug}`
  usePage({
    title: `${post.value.title} — 4o4`,
    description: post.value.description,
    path: `/blog/${post.value.slug}`,
    type: 'article',
    published: post.value.date,
    modified: post.value.updated,
    data: [
      organization,
      {
        '@type': post.value.kind === 'noticia' ? 'NewsArticle' : 'BlogPosting',
        '@id': `${url}#post`,
        mainEntityOfPage: url,
        headline: post.value.title,
        description: post.value.description,
        datePublished: post.value.date,
        dateModified: post.value.updated,
        inLanguage: 'pt-BR',
        author: { '@id': organization['@id'] },
        publisher: { '@id': organization['@id'] },
      },
    ],
  })
}
</script>

<template>
  <NotFound v-if="!post" />
  <template v-else>
    <article class="mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-10 lg:pt-16 lg:pb-32">
      <RouterLink to="/blog" class="group inline-flex h-11 items-center gap-2 text-sm text-fg-subtle hover:text-fg">
        <ArrowLeft class="size-4 transition-transform duration-fast group-hover:-translate-x-1" aria-hidden="true" />
        Blog
      </RouterLink>
      <header class="mt-6 border-b-2 border-brand-fg pb-10 lg:pb-16">
        <p class="flex gap-4 font-mono text-xs text-fg-subtle">
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <span :class="post.kind === 'noticia' && 'text-brand-fg'">{{ kindLabels[post.kind] }}</span>
          <RouterLink :to="`/blog/tema/${post.category}`" class="underline decoration-line-strong underline-offset-4 hover:text-fg">{{ categoryLabels[post.category] }}</RouterLink>
          <span v-if="post.draft" class="text-warning">Rascunho</span>
        </p>
        <h1 class="display mt-4 max-w-5xl text-4xl md:text-display">{{ post.title }}</h1>
        <p class="mt-6 max-w-2xl text-xl text-fg-muted">{{ post.description }}</p>
      </header>
      <div class="grid gap-x-16 lg:grid-cols-12">
        <!-- Written by the 4o4 team in content/blog, turned into HTML at build time. -->
        <div class="max-w-3xl lg:col-span-8 lg:col-start-3">
          <div class="article mt-10 lg:mt-16" v-html="html" />
          <p v-if="post.updated !== post.date" class="mt-10 font-mono text-xs text-fg-subtle">Atualizado em <time :datetime="post.updated">{{ formatDate(post.updated) }}</time></p>
          <p v-if="post.source" class="mt-10 border-t border-line pt-4 text-sm text-fg-subtle">
            Fonte:
            <a :href="post.source" target="_blank" rel="noopener nofollow" class="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ post.sourceName }}</a>
          </p>
        </div>
      </div>
    </article>
    <NextStep />
    <section v-if="others.length" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
      <h2 class="display text-4xl md:text-5xl">Continue lendo.</h2>
      <PostList :posts="others" class="mt-10" />
    </section>
  </template>
</template>
