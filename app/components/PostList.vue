<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { formatDate, kindLabels, type Post } from '@/blog'

defineProps<{ posts: Post[] }>()
</script>

<template>
  <ul class="border-b border-line">
    <li v-for="post in posts" :key="post.slug" class="border-t border-line">
      <RouterLink :to="`/blog/${post.slug}`" class="group grid items-baseline gap-x-16 gap-y-2 py-6 lg:grid-cols-12 lg:py-8">
        <span class="flex gap-x-4 font-mono text-xs text-fg-subtle lg:col-span-2 lg:flex-col lg:gap-y-1">
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <span :class="post.kind === 'noticia' && 'text-brand-fg'">{{ kindLabels[post.kind] }}</span>
          <span v-if="post.draft" class="text-warning">Rascunho</span>
        </span>
        <span class="lg:col-span-9">
          <span class="display block text-3xl decoration-2 underline-offset-8 group-hover:underline md:text-4xl">{{ post.title }}</span>
          <span class="mt-3 block max-w-2xl text-lg text-fg-muted">{{ post.description }}</span>
        </span>
        <ArrowRight class="hidden size-5 justify-self-end text-fg-subtle transition-transform duration-fast group-hover:translate-x-1 group-hover:text-fg lg:block" aria-hidden="true" />
      </RouterLink>
    </li>
  </ul>
</template>
