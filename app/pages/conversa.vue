<script setup lang="ts">
import { ref } from 'vue'
import BookingCalendar from '@/components/BookingCalendar.vue'
import PixelDigit from '@/components/PixelDigit.vue'
import SButton from '@/components/SButton.vue'
import { organization, usePage } from '@/seo'
import { site } from '@/site'

usePage({
  title: 'Peça o Raio-X da 4o4',
  description: 'Raio-X da 4o4: 30 minutos, por vídeo, sem custo e sem compromisso. Depois, até 3 pontos de atenção e o próximo passo. Escolha o dia e o horário.',
  path: '/conversa',
  card: { file: 'og-raio-x.png', alt: '4o4. Peça o seu Raio-X. 30 minutos, por vídeo, sem custo. Até 3 pontos de atenção da sua empresa.' },
  data: [organization],
})

/** The one page where a time is picked. Everything on the site that says "talk to us" leads here. */
const steps = ['Você conta como a empresa funciona hoje.', 'Olhamos, só com informação pública, o domínio e o e-mail da sua empresa.', 'Em até 5 dias úteis depois da conversa, você recebe até 3 pontos de atenção e o próximo passo.']
const calendar = { url: site.bookingUrl }
/** True while the calendar has not opened and the page offers it in a tab of its own. */
const stalled = ref(false)
</script>

<template>
  <!-- On the site's own stage, dark or light: the calendar is Cal.com's and wears the same theme. -->
  <section>
    <div class="mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-10 lg:pt-16 lg:pb-28">
      <div class="grid items-end gap-x-16 gap-y-6 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p class="text-sm text-fg-muted">30 minutos, por vídeo, sem custo</p>
          <h1 class="display mt-4 text-5xl md:text-display">Peça o seu Raio-X.</h1>
        </div>
        <p class="max-w-md text-xl text-fg-muted lg:col-span-5">{{ stalled ? 'Use o botão abaixo para escolher o dia e o horário.' : 'Escolha o dia e o horário aqui embaixo.' }} Não precisa preparar nada, e se a empresa tiver alguém de TI, pode vir junto.</p>
      </div>

      <!-- The calendar across the whole width, as Cal.com lays it out: what it is, the days, the times. -->
      <BookingCalendar v-if="site.canBook" v-bind="calendar" class="mt-10 lg:mt-14" @stalled="stalled = $event" />
      <div v-else class="mt-10 border-t-2 border-fg pt-6 lg:mt-14">
        <p class="max-w-md text-lg text-fg-muted">A agenda ainda não está aberta por aqui. Escreva para a 4o4 e a gente combina o horário por e-mail.</p>
        <SButton :href="`mailto:${site.email}`" variant="primary" size="lg" class="mt-6">Escrever para a 4o4</SButton>
      </div>

      <h2 class="display mt-16 text-3xl md:text-4xl lg:mt-24">Como é o Raio-X.</h2>
      <ol class="mt-8 grid gap-x-16 lg:grid-cols-3">
        <li v-for="(step, index) in steps" :key="step" class="grid grid-cols-[2rem_1fr] items-start gap-x-5 border-t-2 border-fg py-5 lg:grid-cols-1 lg:gap-y-4">
          <PixelDigit :digit="String(index + 1)" class="mt-1 h-8 text-brand lg:h-10" />
          <span class="text-lg">{{ step }}</span>
        </li>
      </ol>
      <p class="mt-8 max-w-3xl text-lg text-fg-muted">O Raio-X olha de fora, só o que é público, e não tem custo. O Diagnóstico é a etapa paga: olha a empresa por dentro, faz o teste de invasão autorizado e mostra quanto custa corrigir.</p>
      <p class="mt-8 text-fg-muted">
        Prefere escrever?
        <a :href="`mailto:${site.email}`" class="font-mono text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ site.email }}</a>
      </p>
    </div>
  </section>
</template>
