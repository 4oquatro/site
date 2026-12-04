<script setup lang="ts">
import ExampleTag from '@/components/ExampleTag.vue'
import PixelAvatar from './PixelAvatar.vue'

/** PLACEHOLDER PEOPLE. There is no real team data yet: swap names, roles and photos together. */
const people = [
  { name: 'Nome Sobrenome', role: 'Testes de invasão' },
  { name: 'Fulana de Tal', role: 'Treinamento', theme: 'red' },
  { name: 'Beltrano de Tal', role: 'Diagnóstico' },
  { name: 'Sicrana de Tal', role: 'Atendimento ao cliente' },
]
</script>

<template>
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
      <div>
        <p v-reveal class="text-sm text-fg-muted">Time</p>
        <h3 v-reveal class="display mt-4 text-5xl md:text-display">Quem faz a 4o4.</h3>
      </div>
      <p v-reveal="1" class="max-w-md text-lg text-fg-muted">Quem testa, quem ensina e quem atende, com nome e rosto.</p>
    </div>

    <div class="mt-10 flex items-center gap-3 lg:mt-14">
      <ExampleTag />
      <span class="text-sm text-fg-subtle">Nomes, funções e retratos são provisórios.</span>
    </div>
    <ul class="mt-4 grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
      <li v-for="(person, index) in people" :key="person.name" v-reveal="index" class="border-r border-b border-line">
        <!-- The square frame. A real photo goes here later: <img class="absolute inset-0 size-full object-cover" /> in place of the avatar. -->
        <div :data-theme="person.theme" class="relative grid aspect-square place-items-center" :class="person.theme ? 'bg-canvas' : 'bg-surface'">
          <PixelAvatar :seed="person.name" class="w-1/2" />
          <span class="absolute top-3 left-3 font-mono text-xs text-fg-subtle">0{{ index + 1 }}</span>
          <span class="absolute right-3 bottom-3 font-mono text-xs text-fg-subtle">foto 1:1</span>
        </div>
        <div class="border-t border-line p-4 sm:p-6">
          <p class="display text-xl sm:text-2xl">{{ person.name }}</p>
          <p class="mt-1 text-fg-muted">{{ person.role }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
