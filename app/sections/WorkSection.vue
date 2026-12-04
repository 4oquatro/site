<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import PixelDigit from '@/components/PixelDigit.vue'
import { digits } from '@/kevin/pixels'

const work = [
  { title: 'Preparamos as pessoas para reconhecer golpes.', detail: 'Treinamento, golpes simulados e um jeito simples de conferir um pagamento antes de pagar.' },
  { title: 'Corrigimos o que o Diagnóstico mostra, dentro do escopo combinado.', detail: 'Acesso em dois passos, limpeza de quem não devia mais entrar, e-mail difícil de falsificar e backup que restaura de verdade.' },
  { title: 'Acompanhamos no dia a dia.', detail: 'Monitoramento, novos testes e apoio quando alguma coisa acontece.' },
]
const teams = [
  { name: 'Defesa', cells: ['bg-fg', 'bg-neutral-soft'], detail: 'Mapeia a infraestrutura, fecha as portas e ensina as pessoas.' },
  { name: 'Teste', cells: ['bg-neutral-soft', 'bg-brand'], detail: 'Tenta invadir, sempre com autorização por escrito.' },
  { name: 'Revisão conjunta', cells: ['bg-fg', 'bg-brand'], detail: 'Com o seu TI, fechamos o que ainda passa.' },
]
</script>

<template>
  <section id="servico" class="relative overflow-hidden bg-surface">
    <BigPixels :rows="digits['3']" class="-top-[6%] -right-[25%] h-[75%] text-neutral-soft opacity-40 lg:right-[2%]" />
    <div class="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-32">
    <p v-reveal class="text-sm text-fg-muted">O que fazemos</p>
    <h2 v-reveal class="display mt-4 max-w-5xl text-5xl md:text-display">O que a 4o4 faz.</h2>
    <ol class="mt-12 border-b border-line lg:mt-16">
      <li v-for="(item, index) in work" :key="item.title" v-reveal="index" class="grid items-start gap-x-16 gap-y-3 border-t border-line py-8 lg:grid-cols-12">
        <PixelDigit :digit="String(index + 1)" class="h-10 text-brand lg:col-span-1 lg:h-14" />
        <span class="display text-3xl md:text-4xl lg:col-span-6">{{ item.title }}</span>
        <span class="max-w-xl text-lg text-fg-muted lg:col-span-5">{{ item.detail }}</span>
      </li>
    </ol>
    <p v-reveal class="mt-6 max-w-2xl text-sm text-fg-subtle">Escopo, prazo e entregas fechados em cada passo. O que não entra está escrito.</p>

    <div class="mt-20 grid gap-x-16 gap-y-10 lg:mt-32 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <h2 v-reveal class="display text-4xl md:text-5xl">Com o seu TI, não no lugar dele.</h2>
        <p v-reveal="1" class="mt-6 max-w-xl text-lg text-fg-muted">
          O TI cuida das máquinas e faz a maior parte das mudanças. A 4o4 define, testa, acompanha e mostra o resultado. Se a empresa não tem TI, combinamos antes o que fica com a 4o4.
        </p>
      </div>
      <ul class="self-end border-b border-line lg:col-span-7">
        <li v-for="(team, index) in teams" :key="team.name" v-reveal="index" class="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 border-t border-line py-5 sm:grid-cols-[auto_11rem_1fr] sm:gap-x-6">
          <span class="flex gap-0.5" aria-hidden="true"><span v-for="(cell, at) in team.cells" :key="at" class="size-3" :class="cell" /></span>
          <span class="display text-xl">{{ team.name }}</span>
          <span class="col-span-2 text-lg text-fg-muted sm:col-span-1">{{ team.detail }}</span>
        </li>
      </ul>
    </div>
    </div>
  </section>
</template>
