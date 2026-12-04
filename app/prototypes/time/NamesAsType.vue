<script setup lang="ts">
import ExampleTag from '@/components/ExampleTag.vue'
import PixelAvatar from './PixelAvatar.vue'

/** PLACEHOLDER PEOPLE. There is no real team data yet: swap names, roles and lines together. */
const people = [
  { name: 'Nome Sobrenome', role: 'Testes de invasão', line: 'Procura as falhas com autorização por escrito, primeiro de fora, depois de dentro.' },
  { name: 'Fulana de Tal', role: 'Treinamento', line: 'Ensina a equipe a reconhecer um golpe e a conferir um pagamento antes de pagar.' },
  { name: 'Beltrano de Tal', role: 'Diagnóstico', line: 'Diz onde a empresa está e por onde começar, na língua do dono.' },
  { name: 'Sicrana de Tal', role: 'Atendimento ao cliente', line: 'Fala com você e com o seu TI do primeiro dia ao último.' },
]
</script>

<template>
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="flex flex-wrap items-baseline justify-between gap-x-16 gap-y-4">
      <h3 v-reveal class="text-sm text-fg-muted">Quem faz a 4o4.</h3>
      <div v-reveal class="flex items-center gap-3">
        <ExampleTag />
        <span class="text-sm text-fg-subtle">Pessoas provisórias.</span>
      </div>
    </div>
    <ul class="mt-6 border-b border-line-strong">
      <li v-for="(person, index) in people" :key="person.name" v-reveal="index" class="person grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 border-t border-line-strong py-6 sm:gap-x-6 lg:grid-cols-12 lg:gap-x-16 lg:py-8">
        <div class="col-span-2 flex items-center gap-4 sm:gap-6 lg:col-span-8">
          <!-- The small square. A real photo goes here later: <img class="size-full object-cover" /> in place of the avatar. -->
          <span class="avatar grid size-12 shrink-0 place-items-center border border-line sm:size-16 lg:size-20">
            <PixelAvatar :seed="person.name" class="w-3/5" />
          </span>
          <p class="display text-[2rem] leading-none sm:text-5xl lg:text-[4.5rem]">{{ person.name }}</p>
        </div>
        <div class="col-span-2 lg:col-span-4">
          <p class="font-mono text-xs text-brand-fg">{{ person.role }}</p>
          <p class="mt-2 max-w-sm text-lg text-fg-muted">{{ person.line }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* The row under the pointer answers: its square turns red. */
.avatar {
  transition:
    background-color var(--duration-fast) steps(2, end),
    color var(--duration-fast) steps(2, end),
    border-color var(--duration-fast) steps(2, end);
}
@media (hover: hover) {
  .person:hover .avatar {
    border-color: var(--color-red);
    background: var(--color-red);
    color: var(--color-white);
  }
}
</style>
