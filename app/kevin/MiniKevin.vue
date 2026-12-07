<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { site } from '@/site'
import icon4o4 from '@/assets/brand/4o4-icon.svg'
import ExampleTag from '@/components/ExampleTag.vue'
import ToneIcon from '@/components/ToneIcon.vue'
import CellBar from './CellBar.vue'
import { fallback, suggestions as standard, type DemoAnswer } from './demo'
import KevinLogo from './KevinLogo.vue'
import PixelNumber from './PixelNumber.vue'
import type { PresenceState } from './presence'
import { visitorDomain } from './visitor'

/**
 * Kevin, small and working: the same input, the same voice, the same answers on a stage.
 * Nothing leaves the page and nothing is asked of a model: the answers are fixed examples.
 */
const props = defineProps<{ questions?: typeof standard }>()
const suggestions = props.questions ?? standard
const THINKING_MS = 900
const ALERT_MS = 2400

const text = ref('')
const asking = ref('')
const alerting = ref(false)
const shown = shallowRef<{ id: number; question: string; answer: DemoAnswer }>({ id: 0, question: suggestions[0].question, answer: suggestions[0].answer })
let timers: ReturnType<typeof setTimeout>[] = []
onBeforeUnmount(() => timers.forEach(clearTimeout))

const state = computed<PresenceState>(() => (asking.value ? 'analyzing' : alerting.value ? 'alert' : text.value.trim() ? 'listening' : 'idle'))
const stateWord = computed(() => ({ idle: 'Esperando você', listening: 'Ouvindo', analyzing: 'Analisando', alert: 'Encontrei algo' })[state.value])
const toneText = { success: 'text-success', warning: 'text-warning', danger: 'text-danger', neutral: 'text-fg-muted' }

function ask(question: string) {
  const value = question.trim()
  if (!value || asking.value) return
  const known = suggestions.find((item) => item.question.toLowerCase() === value.toLowerCase())
  asking.value = value
  text.value = value
  timers.forEach(clearTimeout)
  timers = [
    setTimeout(() => {
      const answer = known?.answer ?? fallback
      shown.value = { id: shown.value.id + 1, question: value, answer }
      asking.value = ''
      text.value = ''
      alerting.value = answer.kind !== 'text'
      timers.push(setTimeout(() => (alerting.value = false), ALERT_MS))
    }, THINKING_MS),
  ]
}
</script>

<template>
  <div data-theme="light" class="bg-surface shadow-lg">
    <div class="flex h-14 items-center gap-3 border-b border-line px-4 sm:px-6">
      <KevinLogo :state="state" class="size-7" />
      <span class="display text-lg">Kevin</span>
      <span class="hidden truncate font-mono text-xs text-fg-subtle sm:block">{{ visitorDomain || 'suaempresa.com.br' }}</span>
      <span class="sr-only" aria-live="polite">{{ stateWord }}</span>
      <ExampleTag class="ml-auto">Demonstração</ExampleTag>
    </div>

    <div class="px-4 pt-8 pb-10 sm:px-6 lg:px-10 lg:pt-10">
      <form class="relative flex items-end gap-3 overflow-hidden border-b-2 border-fg pb-3 transition-colors duration-fast focus-within:border-brand-fg" @submit.prevent="ask(text)">
        <label for="mini-kevin" class="sr-only">Pergunte ao Kevin</label>
        <input
          id="mini-kevin"
          v-model="text"
          type="text"
          autocomplete="off"
          enterkeyhint="send"
          placeholder="Pergunte ao Kevin"
          class="display min-w-0 flex-1 bg-transparent text-2xl outline-none placeholder:text-fg-subtle md:text-4xl"
          :class="asking && 'text-fg-muted'"
          :readonly="!!asking"
        />
        <button
          type="submit"
          aria-label="Enviar"
          class="flex size-12 shrink-0 items-center justify-center transition duration-fast active:translate-y-px"
          :class="text.trim() && !asking ? 'bg-brand text-on-brand hover:bg-brand-hover' : 'border border-line-strong text-fg-subtle'"
          :disabled="!text.trim() || !!asking"
        >
          <ArrowRight class="size-5" aria-hidden="true" />
        </button>
        <span v-if="asking" class="absolute bottom-0 left-0 h-0.5 w-1/4 animate-sweep bg-brand-fg" aria-hidden="true" />
      </form>
      <ul class="mt-3 flex flex-wrap gap-x-6">
        <li v-for="item in suggestions" :key="item.question">
          <button
            type="button"
            class="h-9 text-sm text-fg-subtle underline decoration-transparent underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-fg disabled:opacity-disabled pointer-coarse:h-11"
            :disabled="!!asking"
            @click="ask(item.question)"
          >
            {{ item.question }}
          </button>
        </li>
      </ul>

      <div class="mt-10 min-h-[26rem] lg:mt-12" aria-live="polite">
        <Transition name="swap" mode="out-in">
          <div v-if="asking" key="asking">
            <p class="display text-4xl md:text-5xl">Estou vendo.</p>
            <p class="mt-3 text-fg-subtle">{{ asking }}</p>
            <div class="mt-8 space-y-3" aria-hidden="true">
              <span v-for="width in ['w-3/4', 'w-1/2', 'w-2/3']" :key="width" class="block h-4 animate-breath bg-neutral-soft" :class="width" />
            </div>
          </div>

          <div v-else-if="shown.answer.kind === 'score'" :key="shown.id" class="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div class="max-w-56 lg:col-span-4 lg:max-w-xs">
              <PixelNumber :value="shown.answer.score" :label="`Nota ${shown.answer.score} de 100`" />
              <CellBar class="mt-6" :value="shown.answer.score" />
              <p class="mt-3 font-mono text-xs text-fg-subtle">nota de 0 a 100</p>
            </div>
            <div class="lg:col-span-8">
              <p class="display text-4xl md:text-5xl">{{ shown.answer.sentence }}</p>
              <ul class="mt-8 border-b border-line">
                <li v-for="row in shown.answer.rows" :key="row.title" class="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-t border-line py-4 sm:grid-cols-[3rem_1fr_auto]">
                  <span class="font-mono text-lg font-semibold">{{ row.meta }}</span>
                  <span class="text-lg font-medium">{{ row.title }}</span>
                  <span class="col-start-2 flex items-center gap-2 text-sm font-medium sm:col-start-3" :class="toneText[row.tone]"><ToneIcon :tone="row.tone" size="sm" />{{ row.word }}</span>
                </li>
              </ul>
              <p class="mt-3 text-sm text-fg-subtle">Cada item mostra quantos pontos tira da nota de 0 a 100.</p>
            </div>
          </div>

          <div v-else-if="shown.answer.kind === 'verdict'" :key="`v${shown.id}`">
            <div class="flex items-center gap-3 text-sm font-medium" :class="toneText[shown.answer.tone]"><ToneIcon :tone="shown.answer.tone" size="lg" />{{ shown.answer.word }}</div>
            <p class="display mt-4 max-w-3xl text-4xl md:text-5xl" :class="toneText[shown.answer.tone]">{{ shown.answer.sentence }}</p>
            <p class="mt-4 max-w-2xl text-xl text-fg-muted">{{ shown.answer.why }}</p>
            <ul class="mt-8 border-b border-line">
              <li v-for="row in shown.answer.rows" :key="row.title" class="grid grid-cols-[5rem_1fr] items-baseline gap-x-4 border-t border-line py-4 sm:grid-cols-[5rem_1fr_auto]">
                <span class="font-mono text-xs text-fg-subtle">{{ row.meta }}</span>
                <span class="text-lg font-medium break-words">{{ row.title }}</span>
                <span class="col-start-2 flex items-center gap-2 text-sm font-medium sm:col-start-3" :class="toneText[row.tone]"><ToneIcon :tone="row.tone" size="sm" />{{ row.word }}</span>
              </li>
            </ul>
            <RouterLink v-if="shown.answer.resolve" :to="site.talkHere" class="mt-8 inline-flex h-11 items-center gap-3 bg-brand px-5 text-sm font-medium text-on-brand transition duration-fast hover:bg-brand-hover active:translate-y-px">
              <img :src="icon4o4" alt="" class="size-5" />
              Resolver com a 4o4
            </RouterLink>
          </div>

          <div v-else :key="`t${shown.id}`">
            <p class="display max-w-3xl text-4xl md:text-5xl">{{ shown.answer.sentence }}</p>
            <p class="mt-4 max-w-2xl text-xl text-fg-muted">{{ shown.answer.why }}</p>
          </div>
        </Transition>
      </div>
      <!-- The demonstration never ends in a dead end: the way to a look at the visitor's own company is always here. -->
      <p class="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-sm text-fg-muted">
        Isto é uma demonstração. Para olhar a sua empresa:
        <RouterLink :to="site.talk" class="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ site.cta }}</RouterLink>
      </p>
    </div>
  </div>
</template>
