<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { analyticsOn, consent } from '@/analytics'
import SButton from './SButton.vue'

/** The question about Google Analytics. Yes and no weigh the same, and it counts nothing before the answer. */
// The answer lives in the browser, so the built HTML never carries the bar.
const ready = ref(false)
onMounted(() => (ready.value = true))
</script>

<template>
  <aside v-if="analyticsOn && ready && !consent" aria-label="Google Analytics" class="fixed inset-x-0 bottom-0 z-overlay border-t border-line-strong bg-surface">
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-x-10 gap-y-4 px-5 py-4 sm:px-10 md:flex-row md:items-center">
      <p class="max-w-2xl text-sm text-fg-muted">
        <span class="font-medium text-fg">Podemos usar também o Google Analytics?</span>
        Já contamos as visitas sem cookies, no nosso servidor. O Google Analytics mostra melhor quais páginas ajudam e quais não, com cookies dele. Sem anúncio e sem venda de dados.
        <RouterLink to="/privacidade" class="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Privacidade</RouterLink>
      </p>
      <div class="flex gap-3 md:ml-auto">
        <SButton @click="consent = 'no'">Recusar</SButton>
        <SButton @click="consent = 'yes'">Aceitar</SButton>
      </div>
    </div>
  </aside>
</template>
