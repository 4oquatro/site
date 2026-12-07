<script setup lang="ts">
import { computed, ref } from 'vue'
import BigPixels from '@/components/BigPixels.vue'
import SButton from '@/components/SButton.vue'
import Wordmark from '@/components/Wordmark.vue'
import BookingCalendar from '@/components/BookingCalendar.vue'
import StairEdge from '@/components/StairEdge.vue'
import { site } from '@/site'

/**
 * The contact block of home version 1. `shown` is false while the block is the hidden version: the calendar then never loads.
 * The red band says who to talk to; the calendar is a block in the visitor's theme that climbs over its bottom edge.
 */
const props = defineProps<{ shown: boolean; topic?: string }>()
const { email, whatsapp, bookingUrl, ctaNote } = site
const hasCalendar = computed(() => site.canBook)
/** True while the calendar has not opened and the block offers it in a tab of its own. */
const stalled = ref(false)
const RING = ['XXX', 'X.X', 'XXX']
/** `topic` goes in the subject of the e-mail, so a message says which page it came from. */
const mailto = `mailto:${email}${props.topic ? `?subject=${encodeURIComponent(`Contato pelo site: ${props.topic}`)}` : ''}`
</script>

<template>
  <section>
    <StairEdge />
    <div data-theme="red" class="relative overflow-hidden bg-canvas">
      <BigPixels :rows="RING" class="-top-[20%] -right-[30%] h-[140%] text-red-700 lg:right-[4%]" />
      <div class="relative mx-auto w-full max-w-7xl px-5 pt-20 pb-40 sm:px-10 lg:pt-28 lg:pb-52">
        <div class="grid items-end gap-x-16 gap-y-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <h2 v-reveal class="display text-5xl md:text-display">Peça o Raio-X.</h2>
            <p v-reveal="1" class="mt-6 max-w-xl text-xl text-fg-muted">{{ ctaNote }} {{ stalled ? 'Use o botão abaixo para escolher o dia e o horário.' : 'Escolha um horário aqui embaixo.' }} Se preferir, escreva:</p>
          </div>
          <div v-reveal="2" class="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <a :href="mailto" class="inline-flex h-11 items-center font-mono text-lg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ email }}</a>
            <SButton v-if="whatsapp" :href="`https://wa.me/${whatsapp}`">Chamar no WhatsApp</SButton>
          </div>
        </div>
      </div>
    </div>

    <div v-if="hasCalendar" class="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-10 lg:pb-28">
      <div v-reveal class="relative -mx-5 -mt-24 border border-line bg-surface px-5 py-8 sm:mx-0 sm:p-10 lg:-mt-36">
        <div class="mb-8 flex items-center justify-between gap-6 border-b border-line pb-5">
          <p class="font-mono text-xs text-fg-subtle">agenda · 30 minutos, por vídeo, sem custo</p>
          <Wordmark class="h-[18px] text-brand-fg" />
        </div>
        <BookingCalendar v-if="shown && hasCalendar" :url="bookingUrl" name="home" @stalled="stalled = $event" />
      </div>
    </div>
  </section>
</template>
