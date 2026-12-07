<script setup lang="ts">
import SButton from '@/components/SButton.vue'
import KevinStage from '@/kevin/KevinStage.vue'
import type { suggestions } from '@/kevin/demo'
import { site } from '@/site'

/** `questions` swaps what the miniature answers, on a page written for one sector. */
defineProps<{ questions?: typeof suggestions }>()
</script>

<template>
  <section id="kevin" class="relative overflow-hidden">
    <div class="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid gap-x-16 gap-y-6 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <p v-reveal class="text-sm text-fg-muted">Outra forma de começar</p>
        <h2 v-reveal class="display mt-4 text-4xl md:text-5xl">O Kevin detecta e explica. A 4o4 corrige.</h2>
      </div>
      <p v-reveal="1" class="max-w-xl self-end text-lg text-fg-muted lg:col-span-5">
        O Kevin é o assistente de cibersegurança com inteligência artificial da 4o4. Tudo acontece num campo só: você pergunta, cola ou anexa, e ele responde. Experimente aqui embaixo.
      </p>
    </div>
    <KevinStage v-reveal :questions="questions" class="mt-4" />
    <div v-reveal class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      <SButton v-if="site.kevinUrl" :href="site.kevinUrl" variant="primary" size="lg">Abrir o Kevin</SButton>
      <SButton href="/kevin" size="lg">Conhecer o Kevin</SButton>
      <p class="max-w-xl text-sm text-fg-subtle">
        As respostas acima são exemplos. No Kevin de verdade você informa o domínio da empresa e ele faz a primeira leitura. O plano Free é gratuito.
      </p>
    </div>
    </div>
  </section>
</template>
