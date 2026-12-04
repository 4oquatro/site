<script setup lang="ts">
import BigPixels from '@/components/BigPixels.vue'
import ExampleTag from '@/components/ExampleTag.vue'
import { PIXEL, toRects } from '@/kevin/pixels'
import ExampleLogo from '@/components/ExampleLogo.vue'

/**
 * EXAMPLE DATA: the logos and the testimonial are made up, so the home only shows this section in development.
 * It goes live when there are real ones, each with the client's written permission.
 * A red block with the title, a sheet in the visitor's theme with one testimonial laid over its corner, and the logo row below.
 */
const clients = [1, 2, 3, 4, 5, 6]
/** The o of the wordmark: a square ring. */
const RING = ['XXX', 'X.X', 'XXX']
/** Opening quotation marks, in blocks. */
const QUOTE = ['XX.XX', 'XX.XX', 'X..X.']
const quoteRects = toRects(QUOTE)
</script>

<template>
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid lg:grid-cols-12">
      <div data-theme="red" class="relative overflow-hidden bg-canvas px-6 pt-10 pb-24 sm:px-10 lg:col-start-1 lg:col-end-9 lg:row-start-1 lg:mb-16 lg:px-14 lg:pt-16 lg:pb-32">
        <BigPixels :rows="RING" class="-right-[12%] -bottom-[45%] h-[120%] text-red-700" />
        <div class="relative">
          <p v-reveal class="text-sm text-fg-muted">Clientes</p>
          <h2 v-reveal class="display mt-4 max-w-md text-4xl md:text-5xl">Quem já passou pela 4o4.</h2>
        </div>
      </div>

      <!-- The sheet: over the corner of the red, and past its lower edge. -->
      <figure v-reveal="1" class="relative -mt-14 ml-5 border border-line bg-raised p-6 sm:ml-16 sm:p-10 lg:col-start-6 lg:col-end-13 lg:row-start-1 lg:mt-28 lg:ml-6 lg:self-end">
        <div class="flex items-start justify-between gap-4">
          <svg :viewBox="`0 0 ${5 * PIXEL} ${3 * PIXEL}`" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" class="h-6 text-brand-fg">
            <rect v-for="(rect, index) in quoteRects" :key="index" v-bind="rect" />
          </svg>
          <ExampleTag>Depoimento de exemplo</ExampleTag>
        </div>
        <blockquote class="display mt-8 text-2xl md:text-3xl">A gente não sabia por onde começar. O diagnóstico mostrou o que olhar primeiro, numa língua que deu para entender.</blockquote>
        <figcaption class="mt-8 border-t border-line pt-4 text-sm">
          <span class="font-medium">Nome Sobrenome</span>
          <span class="text-fg-muted">, Empresa Exemplo Ltda.</span>
        </figcaption>
      </figure>
    </div>

    <div v-reveal class="mt-12 grid items-center gap-x-12 gap-y-4 border-t border-line pt-6 lg:mt-16 lg:grid-cols-[auto_1fr]">
      <p class="flex items-center gap-3 text-sm text-fg-muted">Empresas atendidas <ExampleTag>Logos de exemplo</ExampleTag></p>
      <ul class="grid grid-cols-3 gap-x-4 gap-y-2 lg:grid-cols-6">
        <li v-for="n in clients" :key="n" class="flex h-14 items-center justify-center text-fg-muted transition-colors duration-fast hover:text-fg">
          <ExampleLogo :n="n" />
        </li>
      </ul>
    </div>
  </section>
</template>
