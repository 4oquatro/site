<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import ExampleTag from '@/components/ExampleTag.vue'
import PixelDigit from '@/components/PixelDigit.vue'
import SButton from '@/components/SButton.vue'
import ToneIcon, { type Tone } from '@/components/ToneIcon.vue'
import KevinLogo from '@/kevin/KevinLogo.vue'
import { digits } from '@/kevin/pixels'
import { site } from '@/site'

/** The opening of home version 1. The words and the buttons are the same as in version 2: only the picture differs. Everything on the centre axis; a sheet with a Kevin reading rises from the bottom edge and is cut by it. */
/** The words change on a page written for one sector. */
withDefaults(defineProps<{ kicker?: string; headline?: string; lead?: string }>(), {
  headline: 'Veja por onde um golpe pode entrar na sua empresa.',
  lead: 'Cibersegurança para empresas de 20 a 150 pessoas, contra e-mail falso, senha vazada e conta invadida.',
})

const SCORE = '62'
const findings: { title: string; tone: Tone; word: string }[] = [
  { title: 'Hoje alguém consegue mandar e-mail como se fosse vocês.', tone: 'danger', word: 'Perigo' },
  { title: 'Senhas de três contas deste domínio apareceram em vazamentos.', tone: 'warning', word: 'Atenção' },
  { title: 'Seu site está no ar e o certificado está em dia.', tone: 'success', word: 'Tudo certo' },
]
const toneText = { success: 'text-success', warning: 'text-warning', danger: 'text-danger', neutral: 'text-fg-muted' }
</script>

<template>
  <section data-theme="red" class="relative overflow-hidden bg-canvas pt-16">
    <BigPixels :rows="digits['4']" class="-top-[6%] -right-[34%] h-[112%] text-red-700 sm:-right-[10%]" />
    <div class="relative mx-auto flex min-h-[90svh] w-full max-w-7xl flex-col items-center px-5 pt-14 text-center sm:px-10 lg:pt-20">
      <p v-if="kicker" class="mb-4 text-sm font-medium">{{ kicker }}</p>
      <h1 class="display max-w-5xl text-[2.75rem] leading-none sm:text-5xl md:text-display">{{ headline }}</h1>
      <p class="mt-6 max-w-xl text-xl text-fg-muted">{{ lead }}</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <SButton :href="site.talkHere" variant="primary" size="lg">{{ site.cta }}</SButton>
        <SButton href="/kevin" size="lg">Conhecer o Kevin</SButton>
      </div>
      <p class="mt-4 max-w-lg text-sm text-fg-muted">{{ site.ctaExplained }}</p>

      <!-- The sheet fills what is left of the screen and goes 5rem past the edge, where the section cuts it. -->
      <div class="rise relative mt-14 -mb-20 flex w-full max-w-4xl flex-1 flex-col lg:mt-16">
        <div class="absolute -top-3 -left-3 h-full w-3/5 bg-red-700 sm:-top-6 sm:-left-6" aria-hidden="true" />
        <div data-theme="light" class="relative flex flex-1 flex-col bg-surface text-left" role="img" aria-label="Exemplo de leitura do Kevin: nota 62 de 100 e três achados.">
          <div class="flex items-center gap-3 px-6 pt-6 sm:px-10 sm:pt-8">
            <KevinLogo label="" class="size-5" />
            <span class="text-sm font-medium">Uma leitura do Kevin</span>
            <ExampleTag class="ml-auto" />
          </div>
          <div class="grid gap-x-12 gap-y-8 p-6 pt-6 sm:grid-cols-[9rem_1fr] sm:p-10 sm:pt-8">
            <div>
              <div class="flex gap-2">
                <PixelDigit v-for="(digit, index) in SCORE.split('')" :key="index" :digit="digit" class="h-20 sm:h-24" />
              </div>
              <p class="mt-3 font-mono text-xs text-fg-subtle">nota de 0 a 100</p>
            </div>
            <div>
              <p class="display text-2xl sm:text-3xl">Duas coisas precisam de você.</p>
              <ul class="mt-6 border-b border-line">
                <li v-for="finding in findings" :key="finding.title" class="grid gap-x-6 gap-y-1 border-t border-line py-3 sm:grid-cols-[1fr_auto] sm:items-baseline">
                  <span class="font-medium">{{ finding.title }}</span>
                  <span class="flex items-center gap-2 text-sm font-medium" :class="toneText[finding.tone]"><ToneIcon :tone="finding.tone" size="sm" />{{ finding.word }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The sheet climbs into place in six steps, once. */
.rise {
  animation: rise-window 600ms steps(6, end) 200ms both;
}
@keyframes rise-window {
  from {
    transform: translateY(6rem);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rise {
    animation: none;
  }
}
</style>
