<script setup lang="ts">
import ExampleTag from '@/components/ExampleTag.vue'
import Wordmark from '@/components/Wordmark.vue'
import PixelAvatar from './PixelAvatar.vue'

/** PLACEHOLDER PEOPLE. There is no real team data yet: swap names, roles and photos together. */
const people = [
  { name: 'Nome Sobrenome', role: 'Testes de invasão' },
  { name: 'Fulana de Tal', role: 'Treinamento' },
  { name: 'Beltrano de Tal', role: 'Diagnóstico' },
  { name: 'Sicrana de Tal', role: 'Atendimento ao cliente' },
]
</script>

<template>
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <!-- Two layers on one grid row: the red block, and the light sheet that sits on its right edge. -->
    <div class="grid lg:grid-cols-12 lg:pb-16">
      <div v-reveal data-theme="red" class="flex flex-col bg-canvas p-6 pb-24 sm:p-10 sm:pb-28 lg:col-start-1 lg:col-end-10 lg:row-start-1 lg:min-h-[34rem] lg:p-12 lg:pr-[30%]">
        <h3 class="text-sm font-medium">Quem faz a 4o4.</h3>
        <p class="display mt-6 text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-[4rem] lg:leading-none">A 4o4 trabalha com o seu TI, não no lugar dele.</p>
        <p class="mt-6 max-w-md text-lg text-fg-muted">O TI faz a maior parte das mudanças. A 4o4 define, testa, acompanha e mostra o resultado.</p>
        <Wordmark class="mt-auto hidden h-6 self-start lg:block" />
      </div>

      <div v-reveal="1" data-theme="light" class="relative -mt-16 ml-5 bg-canvas p-6 text-fg sm:ml-16 sm:p-8 lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:mt-24 lg:-mb-16 lg:ml-0 lg:self-end">
        <div class="flex items-center justify-between gap-4">
          <p class="font-mono text-xs text-fg-subtle">time</p>
          <ExampleTag>Exemplo: pessoas provisórias</ExampleTag>
        </div>
        <ul class="mt-6 border-b border-line">
          <li v-for="person in people" :key="person.name" class="flex items-center gap-4 border-t border-line py-4">
            <!-- The small square. A real photo goes here later: <img class="size-full object-cover" /> in place of the avatar. -->
            <span class="grid size-14 shrink-0 place-items-center bg-fg text-canvas">
              <PixelAvatar :seed="person.name" class="w-3/5" />
            </span>
            <span>
              <span class="display block text-xl">{{ person.name }}</span>
              <span class="block text-fg-muted">{{ person.role }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
