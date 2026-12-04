<script setup lang="ts">
import { featuredPosts } from '@/blog'
import PostList from '@/components/PostList.vue'
import SButton from '@/components/SButton.vue'

const latest = featuredPosts(3)
</script>

<template>
  <section v-if="latest.length" id="blog" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 v-reveal class="display max-w-3xl text-4xl md:text-5xl">Para ler antes de precisar.</h2>
      <SButton href="/blog" variant="ghost">Ver todos os textos</SButton>
    </div>
    <PostList v-reveal :posts="latest" class="mt-10 lg:mt-12" />
  </section>
</template>
