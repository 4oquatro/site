<script setup lang="ts">
import { computed, ref } from 'vue'
import ExampleTag from '@/components/ExampleTag.vue'
import SButton from '@/components/SButton.vue'
import type { Sector } from '@/sectors'
import { site } from '@/site'

/**
 * A sum the visitor does with their own numbers: what a stopped day costs. On test, on one sector page.
 * Plain multiplication, shown as such. It predicts nothing and frightens no one.
 */
const props = defineProps<{ cost: NonNullable<Sector['stopCost']> }>()
const units = ref(props.cost.units)
const value = ref(props.cost.value)
const days = ref(1)
const DAYS = [1, 3, 5]
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const total = computed(() => money.format(Math.max(0, Number(units.value) || 0) * Math.max(0, Number(value.value) || 0) * days.value))
const field = 'mt-2 h-14 w-full border-b-2 border-line-strong bg-transparent font-mono text-2xl text-fg focus:border-fg focus:outline-none'
</script>

<template>
  <section id="conta" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <p v-reveal class="text-sm text-fg-muted">Uma conta simples</p>
        <h2 v-reveal class="display mt-4 text-4xl md:text-5xl">{{ cost.title }}</h2>
        <form v-reveal="1" class="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2" @submit.prevent>
          <label class="text-sm text-fg-muted">
            {{ cost.unit }}
            <input v-model="units" type="number" min="0" inputmode="numeric" :class="field" />
          </label>
          <label class="text-sm text-fg-muted">
            Valor médio de cada um, em reais
            <input v-model="value" type="number" min="0" inputmode="numeric" :class="field" />
          </label>
          <fieldset class="sm:col-span-2">
            <legend class="text-sm text-fg-muted">Dias sem sistema</legend>
            <div class="mt-2 flex gap-2">
              <label
                v-for="option in DAYS"
                :key="option"
                class="flex h-11 w-16 cursor-pointer items-center justify-center border font-mono text-sm transition-colors duration-fast has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
                :class="days === option ? 'border-fg bg-fg text-canvas' : 'border-line-strong text-fg hover:border-fg'"
              >
                <input v-model="days" type="radio" name="dias" :value="option" class="sr-only" />
                {{ option }}
              </label>
            </div>
          </fieldset>
        </form>
      </div>
      <div v-reveal class="self-end lg:col-span-6">
        <div class="flex items-center justify-between gap-4 border-t-2 border-fg pt-4">
          <span class="text-sm text-fg-muted">Deixa de entrar</span>
          <ExampleTag>Números de exemplo</ExampleTag>
        </div>
        <output class="display mt-4 block text-[clamp(3rem,9vw,7rem)] leading-none break-words" aria-live="polite">{{ total }}</output>
        <p class="mt-6 max-w-xl text-fg-muted">
          É só a multiplicação dos três números. Não conta remarcação, hora extra nem o que não se mede em dinheiro. No Diagnóstico, a conta do risco é feita com os dados reais da empresa.
        </p>
        <SButton :href="site.talkHere" class="mt-6">{{ site.cta }}</SButton>
        <p class="mt-3 text-sm text-fg-subtle">{{ site.ctaNote }}</p>
      </div>
    </div>
  </section>
</template>
