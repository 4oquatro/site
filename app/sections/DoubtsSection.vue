<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'

withDefaults(defineProps<{ doubts?: { say: string; answer: string }[] }>(), {
  doubts: () => [
  { say: '"Somos pequenos demais para isso."', answer: 'Muitos ataques são automáticos: o robô não escolhe por tamanho. E uma empresa pequena também é o caminho para chegar no cliente grande dela.' },
  { say: '"Meu TI já cuida."', answer: 'Ótimo. A 4o4 não substitui o TI: confere, com autorização, o que ele montou e ajuda a fechar o que faltar.' },
  { say: '"Deve ser caro."', answer: 'O Raio-X não tem custo. Depois, cada passo tem preço e entregas combinados antes de começar. Se a empresa assinar o Programa em até 30 dias da entrega do Diagnóstico, o valor do Diagnóstico é abatido por inteiro.' },
  ],
})
</script>

<template>
  <section id="perguntas" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <h2 v-reveal class="display text-4xl md:text-5xl lg:col-span-5">O que a gente costuma ouvir.</h2>
      <div class="border-b border-line lg:col-span-7">
        <details v-for="(doubt, index) in doubts" :key="doubt.say" v-reveal="index" class="group border-t border-line">
          <summary class="flex items-center justify-between gap-6 py-5">
            <span class="display text-xl md:text-2xl">{{ doubt.say }}</span>
            <ChevronDown class="size-4 shrink-0 text-fg-subtle transition-transform duration-base group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p class="max-w-xl pb-6 text-lg text-fg-muted">{{ doubt.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
