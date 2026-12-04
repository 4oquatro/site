<script setup lang="ts">
import SButton from '@/components/SButton.vue'
import StairEdge from '@/components/StairEdge.vue'
import Wordmark from '@/components/Wordmark.vue'
import { site } from '@/site'

/** The contact block of home version 2. No calendar on the page: a compact band with the title, the e-mail and one button. */
const props = defineProps<{ topic?: string }>()
const { email, whatsapp, talk, cta, ctaNote } = site
/** `topic` goes in the subject of the e-mail, so a message says which page it came from. */
const mailto = `mailto:${email}${props.topic ? `?subject=${encodeURIComponent(`Contato pelo site: ${props.topic}`)}` : ''}`
</script>

<template>
  <StairEdge />
  <section data-theme="red" class="bg-canvas">
    <div class="mx-auto w-full max-w-7xl px-5 py-14 sm:px-10 lg:py-20">
      <div class="grid items-end gap-x-16 gap-y-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <Wordmark v-reveal class="h-6" />
          <h2 v-reveal class="display mt-8 text-5xl md:text-display">Peça o Raio-X.</h2>
        </div>
        <div v-reveal="1" class="border-t border-line-strong pt-6 lg:col-span-5">
          <p class="max-w-md text-lg text-fg-muted">{{ ctaNote }} Ou um e-mail contando o que preocupa você.</p>
          <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <SButton :href="talk" variant="primary" size="lg">{{ cta }}</SButton>
            <SButton v-if="whatsapp" :href="`https://wa.me/${whatsapp}`" size="lg">Chamar no WhatsApp</SButton>
          </div>
          <a :href="mailto" class="mt-4 inline-flex h-11 items-center font-mono text-base underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ email }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
