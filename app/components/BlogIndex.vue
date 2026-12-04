<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { categoryLabels, PAGE_SIZE, posts, postsOf, type Category } from '@/blog'
import BigPixels from '@/components/BigPixels.vue'
import NextStep from '@/components/NextStep.vue'
import NotFound from '@/components/NotFound.vue'
import PostList from '@/components/PostList.vue'
import { glyphs } from '@/kevin/pixels'
import { organization, SITE_URL, usePage } from '@/seo'

/**
 * Every list of the blog: all posts (/blog), the news and each theme (/blog/tema/<topic>), and their further pages
 * (…/pagina/<n>). Each one is a page of its own, written out at build time, so a search engine can reach every post.
 */
const route = useRoute()
const topic = String(route.params.topic ?? '')
const page = Number(route.params.page ?? 1)

const topics = [
  { id: '', label: 'Tudo' },
  { id: 'noticias', label: 'Notícias' },
  ...Object.entries(categoryLabels).map(([id, label]) => ({ id, label })),
].filter((item) => postsOf(item.id).length)

const all = postsOf(topic)
const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE))
// The first page has one address only: /blog/pagina/1 does not exist.
const exists = topics.some((item) => item.id === topic) && Number.isInteger(page) && page >= 1 && page <= pages && route.params.page !== '1'
const shown = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

const base = topic ? `/blog/tema/${topic}` : '/blog'
const pathOf = (number: number) => (number === 1 ? base : `${base}/pagina/${number}`)
const label = topics.find((item) => item.id === topic)?.label ?? ''
const titles: Record<string, string> = {
  noticias: 'Notícias de segurança para empresas',
  golpes: 'Golpes contra empresas: como funcionam e como evitar',
  acessos: 'Senhas e acessos da empresa',
  dados: 'Dados da empresa e dos clientes',
  continuidade: 'Quando a empresa para: como voltar',
} satisfies Record<Category | 'noticias', string>
// Every page while they are few; with many, the first, the last and the ones around the current. 0 stands for a gap.
const numbers = Array.from({ length: pages }, (_, at) => at + 1)
  .filter((number) => pages <= 7 || number === 1 || number === pages || Math.abs(number - page) <= 1)
  .flatMap((number, at, kept) => (at && number - kept[at - 1] > 1 ? [0, number] : [number]))
const numbered = computed(() => (page > 1 ? ` (página ${page})` : ''))

if (exists) {
  usePage({
    title: topic ? `${titles[topic]}${numbered.value} — Blog da 4o4` : `Blog da 4o4 — segurança para donos de empresa, sem jargão${numbered.value}`,
    description: topic
      ? `${titles[topic]}: textos da 4o4 para o dono de uma pequena ou média empresa, sem jargão.`
      : 'Golpe do boleto, WhatsApp clonado, senha vazada: o que o dono de uma pequena ou média empresa precisa saber e fazer, explicado sem jargão.',
    path: pathOf(page),
    data: [organization, { '@type': 'Blog', '@id': `${SITE_URL}/blog#blog`, url: `${SITE_URL}/blog`, name: 'Blog da 4o4', inLanguage: 'pt-BR', publisher: { '@id': organization['@id'] } }],
  })
}
</script>

<template>
  <NotFound v-if="!exists" />
  <template v-else>
    <section class="relative overflow-hidden">
      <BigPixels :rows="glyphs.warning" class="-top-[10%] -right-[20%] h-[36rem] text-neutral-soft lg:right-[2%]" />
      <div class="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-10 lg:pt-20 lg:pb-32">
        <p class="text-sm text-fg-muted">Blog<template v-if="topic"> · {{ label }}</template></p>
        <h1 class="display mt-4 max-w-5xl text-5xl md:text-display">O que o dono precisa saber, sem jargão.</h1>
        <p class="mt-6 max-w-xl text-xl text-fg-muted">Golpes e falhas que atingem empresas pequenas e médias, e o que fazer a respeito. Um assunto por texto.</p>
        <nav v-if="posts.length > 1" class="mt-12 flex flex-wrap gap-x-6 lg:mt-16" aria-label="Temas">
          <RouterLink
            v-for="item in topics"
            :key="item.id"
            :to="item.id ? `/blog/tema/${item.id}` : '/blog'"
            class="flex h-9 items-center border-b-2 text-sm transition-colors duration-fast pointer-coarse:h-11"
            :class="topic === item.id ? 'border-fg font-medium text-fg' : 'border-transparent text-fg-subtle hover:text-fg'"
            :aria-current="topic === item.id ? 'page' : undefined"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
        <PostList :posts="shown" class="mt-6" />
        <nav v-if="pages > 1" class="mt-10 flex items-center justify-between gap-6 text-sm" aria-label="Páginas">
          <RouterLink v-if="page > 1" :to="pathOf(page - 1)" class="flex h-11 items-center text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Mais recentes</RouterLink>
          <span v-else />
          <ol class="flex items-center font-mono text-sm">
            <li v-for="(number, at) in numbers" :key="at">
              <span v-if="!number" class="px-2 text-fg-subtle" aria-hidden="true">…</span>
              <RouterLink
                v-else
                :to="pathOf(number)"
                class="flex size-11 items-center justify-center border-b-2 transition-colors duration-fast"
                :class="number === page ? 'border-fg text-fg' : 'border-transparent text-fg-subtle hover:text-fg'"
                :aria-current="number === page ? 'page' : undefined"
                :aria-label="`Página ${number}`"
              >
                {{ number }}
              </RouterLink>
            </li>
          </ol>
          <RouterLink v-if="page < pages" :to="pathOf(page + 1)" class="flex h-11 items-center text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Mais antigos</RouterLink>
          <span v-else />
        </nav>
      </div>
    </section>
    <NextStep />
  </template>
</template>
