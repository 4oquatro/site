<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { CODE, toCode } from '@/certificates'

/** Where someone types the code printed on a seal. Any well-formed code opens its page, which says if it exists. */
const text = ref('')
const wrong = ref(false)
const router = useRouter()

function go() {
  const code = toCode(text.value)
  wrong.value = !CODE.test(code)
  if (!wrong.value) router.push(`/certificado/${code}`)
}
</script>

<template>
  <form novalidate @submit.prevent="go">
    <label for="codigo" class="text-sm font-medium">Código do certificado</label>
    <div class="mt-2 flex border-b-2 border-fg transition-colors duration-fast focus-within:border-brand-fg">
      <input
        id="codigo"
        v-model="text"
        type="text"
        autocapitalize="none"
        autocomplete="off"
        spellcheck="false"
        placeholder="4o4-xxxx-xxxx"
        :aria-invalid="wrong || undefined"
        aria-describedby="codigo-nota"
        class="h-14 min-w-0 flex-1 bg-transparent font-mono text-lg text-fg placeholder:text-fg-subtle focus:outline-none"
        @input="wrong = false"
      />
      <button type="submit" aria-label="Conferir" class="flex size-14 shrink-0 items-center justify-center text-fg transition-colors duration-fast hover:bg-fg hover:text-canvas">
        <ArrowRight class="size-5" aria-hidden="true" />
      </button>
    </div>
    <p id="codigo-nota" class="mt-2 text-sm text-fg-subtle" :role="wrong ? 'alert' : undefined">
      {{ wrong ? 'Digite o código como está no crachá (ex.: 4o4-XXXX-XXXX).' : 'Está no crachá, na linha "código".' }}
    </p>
  </form>
</template>
