<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import PixelDigit from '@/components/PixelDigit.vue'
import SButton from '@/components/SButton.vue'
import { digits } from '@/kevin/pixels'
import { site } from '@/site'

/** The opening of home version 2. Same words and buttons as version 1; here the process is the picture: four steps down a staircase, joined by a line that draws itself once. */
/** The words change on a page written for one sector. */
withDefaults(defineProps<{ kicker?: string; headline?: string; lead?: string }>(), {
  headline: 'Veja por onde um golpe pode entrar na sua empresa.',
  lead: 'Cibersegurança para pequenas e médias empresas, contra e-mail falso, senha vazada e boleto trocado.',
})

const steps = [
  { name: 'Diagnóstico', what: 'Mapeamos a infraestrutura e tentamos invadir, com autorização.' },
  { name: 'Correção', what: 'O que foi encontrado é corrigido, junto com o seu TI.' },
  { name: 'Treinamento', what: 'O time aprende a reconhecer um golpe.' },
  { name: 'Monitoramento', what: 'Seguimos acompanhando depois.' },
]
</script>

<template>
  <section class="relative overflow-hidden">
    <BigPixels :rows="digits['4']" class="-right-[30%] -bottom-[12%] h-[70%] text-surface lg:-right-[6%] lg:h-[90%]" />
    <div class="relative mx-auto grid min-h-[90svh] w-full max-w-7xl items-center gap-x-16 gap-y-14 px-5 pt-28 pb-16 sm:px-10 lg:grid-cols-12 lg:py-24">
      <div class="lg:col-span-6">
        <p v-if="kicker" class="mb-4 text-sm font-medium text-fg-muted">{{ kicker }}</p>
        <h1 class="display text-[2.5rem] leading-[1.05] sm:text-5xl">{{ headline }}</h1>
        <p class="mt-6 max-w-lg text-xl text-fg-muted">{{ lead }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <SButton :href="site.talkHere" variant="primary" size="lg">{{ site.cta }}</SButton>
          <SButton href="/kevin" size="lg">Conhecer o Kevin</SButton>
        </div>
        <p class="mt-4 text-sm text-fg-muted">{{ site.ctaNote }}</p>
      </div>

      <ol class="flow lg:col-span-6">
        <li v-for="(step, index) in steps" :key="step.name" class="step relative" :style="{ '--i': index }">
          <span v-if="index" class="elbow" aria-hidden="true" />
          <span v-if="index < steps.length - 1" class="drop" aria-hidden="true" />
          <div class="body flex items-start gap-4">
            <span class="node flex shrink-0 items-center justify-center bg-brand text-on-brand"><PixelDigit :digit="String(index + 1)" class="h-1/2" /></span>
            <div class="min-w-0">
              <p class="display text-xl sm:text-2xl xl:text-3xl">{{ step.name }}</p>
              <p class="mt-1 text-sm text-fg-muted sm:text-base">{{ step.what }}</p>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/*
 * Each step is indented one notch further than the one before. Two pieces of line join a step to the next:
 * `drop` falls from under its square to the end of the row, `elbow` carries on down and turns right into the next square.
 */
.flow {
  --node: 2rem;
  --indent: 1.75rem;
  --gap: 1.75rem;
  --line: 2px;
  --beat: 420ms;
  --start: 300ms;
}
@media (min-width: 40rem) {
  .flow {
    --node: 3rem;
    --indent: 3rem;
    --gap: 2.5rem;
  }
}
@media (min-width: 80rem) {
  .flow {
    --indent: 4.5rem;
  }
}
.step {
  --top: 0rem;
  padding-left: calc(var(--i) * var(--indent));
}
.step + .step {
  --top: var(--gap);
  padding-top: var(--gap);
}
.node {
  width: var(--node);
  height: var(--node);
}
.drop {
  position: absolute;
  top: calc(var(--top) + var(--node));
  bottom: 0;
  left: calc(var(--i) * var(--indent) + var(--node) / 2 - var(--line) / 2);
  width: var(--line);
  background: var(--color-brand-fg);
  transform-origin: top;
  animation: drop calc(var(--beat) / 3) steps(3, start) calc(var(--start) + var(--i) * var(--beat)) both;
}
.elbow {
  position: absolute;
  top: 0;
  left: calc((var(--i) - 1) * var(--indent) + var(--node) / 2 - var(--line) / 2);
  width: calc(var(--indent) - var(--node) / 2 + var(--line) / 2);
  height: calc(var(--gap) + var(--node) / 2 + var(--line) / 2);
  border: 0 solid var(--color-brand-fg);
  border-left-width: var(--line);
  border-bottom-width: var(--line);
  animation: elbow calc(var(--beat) * 2 / 3) steps(6, start) calc(var(--start) + (var(--i) - 1) * var(--beat) + var(--beat) / 3) both;
}
/* The steps jump at the start of each interval: with a jump at the end, a delay that is not a whole number of milliseconds can leave a step one jump short for good. */
.step + .step .body {
  animation: appear 120ms steps(2, start) calc(var(--start) + var(--i) * var(--beat)) both;
}
@keyframes drop {
  from {
    transform: scaleY(0);
  }
}
@keyframes elbow {
  0% {
    clip-path: inset(0 calc(100% - var(--line)) 100% 0);
  }
  50% {
    clip-path: inset(0 calc(100% - var(--line)) 0 0);
  }
  100% {
    clip-path: inset(0);
  }
}
@keyframes appear {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .drop,
  .elbow,
  .step + .step .body {
    animation: none;
  }
}
</style>
