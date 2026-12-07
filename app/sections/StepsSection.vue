<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PixelDigit from '@/components/PixelDigit.vue'
import SButton from '@/components/SButton.vue'
import { site } from '@/site'
import { stepsInShort } from '@/steps'

/**
 * A line of pixels links four equal nodes: across on a wide screen, down on a narrow one.
 * It draws itself the first time it enters the screen, and runs on past the last node: monitoring does not end.
 * A band over the last three nodes says that they are the Programa; the first, the Diagnóstico, stands alone.
 * `brief` gives each step one line, on a page that has its own subject and links to the whole of it.
 */
defineProps<{ brief?: boolean }>()
const steps: { name: string; lead: string; items: string[]; notes?: string[] }[] = [
  {
    name: 'Diagnóstico',
    lead: 'Com tudo combinado antes e autorização por escrito. Você sabe onde está e quanto custa corrigir antes de decidir.',
    items: ['Levantamento de computadores, contas, e-mail e acessos', 'Teste de invasão, combinado antes e com autorização por escrito', 'Nota de 0 a 100, os problemas por ordem de importância e quanto cada um pode custar em reais', 'Quanto custa corrigir'],
    notes: [
      'Combinamos antes o que será testado, quando e com quem do seu TI.',
      'O valor é combinado no Raio-X, antes de qualquer compromisso.',
      'Se a empresa assinar o Programa em até 30 dias da entrega do Diagnóstico, o valor do Diagnóstico é abatido por inteiro.',
    ],
  },
  {
    name: 'Correção',
    lead: 'Corrigir e testar de novo.',
    items: ['Correção guiada, com o TI da empresa', 'Novo teste de invasão depois da correção', 'A nota antes e depois'],
  },
  {
    name: 'Treinamento do time',
    lead: 'Quem trabalha na empresa aprende a reconhecer um golpe.',
    items: ['Palestras', 'Treinamentos', 'Campanhas de golpe simulado'],
  },
  {
    name: 'Monitoramento',
    lead: 'O acompanhamento e os testes continuam durante o contrato.',
    items: ['Acompanhamento da rede e dos acessos durante o contrato', 'Novos testes de invasão, no calendário combinado', 'Novas campanhas de golpe simulado ao longo do contrato'],
  },
]
</script>

<template>
  <section id="etapas" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-8">
        <p v-reveal class="text-sm text-fg-muted">Como funciona</p>
        <h2 v-reveal class="display mt-4 text-5xl md:text-display">Do diagnóstico ao dia a dia.</h2>
      </div>
      <p v-reveal="1" class="max-w-xl text-lg text-fg-muted lg:col-span-4">Primeiro o Diagnóstico. Depois, se fizer sentido, o Programa 4o4, que corrige, treina e acompanha.</p>
    </div>

    <ol v-reveal class="track relative mt-14 grid lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
      <!-- The line: square dashes, behind the nodes. One drawing per direction. -->
      <svg class="line-x absolute inset-x-0 top-[78px] hidden h-1 w-full text-brand-fg lg:block" shape-rendering="crispEdges" aria-hidden="true">
        <line x1="0" y1="2" x2="100%" y2="2" stroke="currentColor" stroke-width="4" stroke-dasharray="4 4" />
      </svg>
      <svg class="line-y absolute top-0 left-[18px] h-full w-1 text-brand-fg lg:hidden" shape-rendering="crispEdges" aria-hidden="true">
        <line x1="2" y1="0" x2="2" y2="100%" stroke="currentColor" stroke-width="4" stroke-dasharray="4 4" />
      </svg>

      <li v-for="(step, index) in steps" :key="step.name" class="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-14 lg:block lg:pb-0" :style="{ '--n': index }">
        <!-- The band runs over the three parts of the Programa (on a narrow screen, over its first). Over the Diagnóstico it only keeps the place, on a wide screen. -->
        <p
          class="band col-span-2 mb-6 flex h-9 items-center px-3 font-mono text-xs"
          :class="[index === 0 ? 'max-lg:hidden' : 'bg-brand text-on-brand', (index === 1 || index === 2) && 'lg:-mr-9', index > 1 && 'max-lg:hidden']"
          :aria-hidden="index !== 1 || undefined"
        >
          <span v-if="index === 1">Programa 4o4 · etapas 2 a 4</span>
        </p>
        <span class="node grid size-10 place-items-center bg-brand text-on-brand">
          <PixelDigit :digit="String(index + 1)" class="h-5" />
        </span>
        <div class="body lg:mt-8">
          <p class="font-mono text-xs text-fg-subtle">etapa 0{{ index + 1 }}</p>
          <template v-if="brief">
            <h3 class="display mt-2 text-3xl lg:text-2xl">{{ stepsInShort[index]!.name }}</h3>
            <p class="mt-3 text-fg-muted">{{ stepsInShort[index]!.what }}</p>
          </template>
          <template v-else>
            <h3 class="display mt-2 text-3xl lg:min-h-[2lh] lg:text-2xl">{{ step.name }}</h3>
            <p class="mt-3 text-fg-muted lg:min-h-[4lh] xl:min-h-[3lh]">{{ step.lead }}</p>
            <ul class="mt-6 border-b border-line">
              <li v-for="item in step.items" :key="item" class="border-t border-line py-3">{{ item }}</li>
            </ul>
            <p v-for="note in step.notes" :key="note" class="mt-3 text-sm text-fg-muted">{{ note }}</p>
          </template>
        </div>
      </li>
    </ol>

    <div class="grid gap-x-16 gap-y-8 border-t border-line pt-8 lg:mt-14 lg:grid-cols-12 lg:items-center">
      <p v-reveal class="max-w-xl text-sm text-fg-subtle lg:col-span-6">
        Qualquer teste só acontece com autorização por escrito.
      </p>
      <div v-reveal="1" class="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-6 lg:justify-end">
        <SButton v-if="brief" href="/#etapas" variant="ghost">Como a 4o4 trabalha</SButton>
        <p v-else class="text-sm text-fg-subtle">
          Para começar sem compromisso, peça o Raio-X. Ou
          <RouterLink to="/kevin" class="text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-fg">conheça o Kevin</RouterLink>.
        </p>
        <SButton :href="site.talkHere" variant="primary" size="lg">{{ site.cta }}</SButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* v-reveal puts .reveal on the track only when it starts below the screen, then .is-in when it arrives. Without it, everything is simply drawn. */
@media (prefers-reduced-motion: no-preference) {
  .track.reveal .line-x {
    clip-path: inset(0 100% 0 0);
  }
  .track.reveal .line-y {
    clip-path: inset(0 0 100% 0);
  }
  .track.reveal.is-in .line-x,
  .track.reveal.is-in .line-y {
    clip-path: inset(0);
    transition: clip-path 1400ms steps(28, end) 200ms;
  }
  /* On a narrow screen the steps are one under the other and the reader scrolls past them: nothing waits its turn. */
  @media (max-width: 63.99rem) {
    .track.reveal li {
      --n: 0 !important;
    }
    .track.reveal.is-in .line-y {
      transition-duration: 500ms;
    }
  }
  /* The band is wiped in from the left, each piece as the line reaches its node. */
  .track.reveal .band {
    clip-path: inset(0 100% 0 0);
  }
  .track.reveal.is-in .band {
    clip-path: inset(0);
    transition: clip-path 350ms steps(7, end) calc(200ms + var(--n) * 350ms);
  }
  /* Each node lands as the line reaches it, then its words rise. */
  .track.reveal .node {
    opacity: 0;
  }
  .track.reveal.is-in .node {
    opacity: 1;
    transition: opacity 1ms linear calc(200ms + var(--n) * 350ms);
  }
  .track.reveal .body {
    opacity: 0;
    transform: translateY(calc(var(--spacing) * 2));
  }
  .track.reveal.is-in .body {
    opacity: 1;
    transform: none;
    transition:
      opacity var(--duration-slow) var(--ease-out) calc(300ms + var(--n) * 350ms),
      transform var(--duration-slow) var(--ease-out) calc(300ms + var(--n) * 350ms);
  }
}
</style>
