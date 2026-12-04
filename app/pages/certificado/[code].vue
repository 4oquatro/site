<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft } from 'lucide-vue-next'
import { RouterLink, useRoute } from 'vue-router'
import { formatDate } from '@/blog'
import { certificateTypes, findCertificate, statuses, statusOf } from '@/certificates'
import { downloadBadge, embedCode, linkedInProfileUrl, linkedInShareUrl } from '@/certificates/share'
import SButton from '@/components/SButton.vue'
import CertificateBadge from '@/components/CertificateBadge.vue'
import CertificateField from '@/components/CertificateField.vue'
import ExampleTag from '@/components/ExampleTag.vue'
import HangingPass from '@/components/HangingPass.vue'
import ToneIcon from '@/components/ToneIcon.vue'
import { glyphs } from '@/kevin/pixels'
import BigPixels from '@/components/BigPixels.vue'
import { SITE_URL, usePage } from '@/seo'
import { site } from '@/site'

/** What anyone sees when they check a pass: whose it is, what was verified, until when, and if it still stands. */
const code = String(useRoute().params.code)
const certificate = findCertificate(code)
const status = statusOf(certificate)
const state = statuses[status]
const type = certificate && certificateTypes[certificate.type]
const address = `${SITE_URL.replace('https://', '')}/certificado/${code}`

usePage({
  title: certificate ? `${type!.name}: ${certificate.holder} — Certificado 4o4` : 'Certificado não encontrado — 4o4',
  description: 'Página de conferência de um certificado da 4o4.',
  path: `/certificado/${code}`,
  index: false,
})

const facts = computed(() =>
  certificate
    ? [
        { label: 'emitido em', value: formatDate(certificate.issued) },
        { label: 'conferido em', value: address },
      ]
    : [],
)
const checking = [
  { title: 'Olhe o endereço.', detail: `Esta página só é verdadeira em ${SITE_URL.replace('https://', '')}. Um crachá que leva a outro endereço não é da 4o4.` },
  { title: 'Compare o nome.', detail: 'O nome acima precisa ser o da empresa ou da pessoa que mostrou o crachá a você.' },
  { title: 'Leia o que foi verificado.', detail: 'O certificado vale para o que está escrito aqui, na data em que foi emitido. Nada além disso.' },
]
const grounds = ['bg-white', 'bg-black', 'bg-[#1f4e79]']
const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(embedCode(certificate!))
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <section class="relative overflow-hidden">
    <BigPixels v-if="!certificate" :rows="glyphs[state.tone]" class="-top-[6%] -right-[24%] h-[34rem] text-neutral-soft lg:right-[4%]" />
    <div class="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-10 lg:pt-16 lg:pb-28">
      <RouterLink to="/certificado" class="group inline-flex h-11 items-center gap-2 text-sm text-fg-subtle hover:text-fg">
        <ArrowLeft class="size-4 transition-transform duration-fast group-hover:-translate-x-1" aria-hidden="true" />
        Conferir outro
      </RouterLink>
      <div class="mt-6 grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p class="flex items-center gap-3 text-sm text-fg-muted">Certificado 4o4 <ExampleTag v-if="certificate" /></p>
          <div class="mt-4 flex items-center gap-5">
            <ToneIcon :tone="state.tone" size="xl" />
            <h1 class="display text-5xl md:text-display">{{ state.word }}</h1>
          </div>
          <p class="mt-6 max-w-xl text-xl text-fg-muted">{{ certificate?.example ? 'Exemplo: não é um certificado real. A página de um certificado de verdade aparece assim.' : state.line }}</p>
        </div>

        <!-- Third in the source so that on a narrow screen the pass comes right after the answer. -->
        <div v-if="certificate && type" class="lg:col-span-7 lg:row-start-2">
            <p class="text-sm text-fg-muted">{{ type.name }}</p>
            <h2 class="display mt-2 text-4xl md:text-5xl">{{ certificate.holder }}</h2>
            <p class="mt-4 max-w-xl text-lg text-fg-muted">{{ type.attests }}</p>

            <h3 class="mt-12 text-sm font-medium">O que a 4o4 verificou</h3>
            <ul class="mt-3 border-b border-line">
              <li v-for="item in type.checked" :key="item" class="flex items-start gap-3 border-t border-line py-4 text-lg">
                <ToneIcon tone="success" size="sm" class="mt-1.5" />{{ item }}
              </li>
              <li class="flex items-start gap-3 border-t border-line py-4 text-lg">
                <ToneIcon tone="neutral" size="sm" class="mt-1.5" /><span><span class="text-fg-muted">Alcance:</span> {{ certificate.scope }}</span>
              </li>
            </ul>

            <h3 class="mt-10 text-sm font-medium">O que este certificado não diz</h3>
            <p class="mt-3 max-w-xl text-fg-muted">
              Que {{ type.holder === 'pessoa' ? 'a pessoa nunca vai cair em um golpe' : 'a empresa é à prova de ataque' }}. Não é uma certificação oficial nem uma auditoria: é o registro do que a 4o4 verificou, na data de emissão.
            </p>
        </div>

        <!-- The pass of this certificate, hanging beside the answer. It loses its colour when the certificate no longer stands. -->
        <div v-if="certificate && type" class="max-lg:row-start-2 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1">
          <HangingPass :type="certificate.type" :holder="certificate.holder" :validity="`${status === 'valid' ? 'até' : 'era até'} ${formatDate(certificate.validUntil)}`" :code="certificate.code" :example="certificate.example" :standing="status === 'valid'" />
          <p class="text-sm text-fg-subtle">Este é o crachá deste certificado. O nome, o prazo e o código nele têm de ser os desta página.</p>
          <dl class="mt-6 border-b border-line font-mono text-xs">
            <div v-for="fact in facts" :key="fact.label" class="flex justify-between gap-4 border-t border-line py-3">
              <dt class="shrink-0 text-fg-subtle">{{ fact.label }}</dt>
              <dd class="text-right break-all">{{ fact.value }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <template v-if="certificate && type">
        <h2 class="display mt-20 text-3xl md:text-4xl lg:mt-28">Para quem está conferindo.</h2>
        <ol class="mt-8 grid gap-x-16 lg:grid-cols-3">
          <li v-for="step in checking" :key="step.title" class="border-t-2 border-fg py-5">
            <p class="text-lg font-medium">{{ step.title }}</p>
            <p class="mt-2 text-fg-muted">{{ step.detail }}</p>
          </li>
        </ol>

        <template v-if="status === 'valid' && !certificate.example">
          <h2 class="display mt-20 text-3xl md:text-4xl lg:mt-28">{{ type.holder === 'pessoa' ? 'Como mostrar.' : 'Como a empresa mostra.' }}</h2>
          <div class="mt-8 grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
            <div class="lg:col-span-5">
              <!-- The seal alone, the file that goes on the holder's site, as it looks away from here: on paper, on a dark site, on a colour that is not ours. -->
              <div class="grid grid-cols-3">
                <div v-for="ground in grounds" :key="ground" class="flex items-center justify-center p-4" :class="ground"><CertificateBadge :type="certificate.type" class="w-[76px]" /></div>
              </div>
              <p class="mt-3 text-sm text-fg-subtle">O mesmo arquivo em fundos diferentes. O fio branco mantém o contorno em qualquer cor.</p>
              <div class="mt-6 flex flex-wrap gap-3">
                <SButton size="sm" @click="downloadBadge(certificate, 'png')">Baixar PNG</SButton>
                <SButton size="sm" @click="downloadBadge(certificate, 'svg')">Baixar SVG</SButton>
                <SButton size="sm" :href="type.holder === 'pessoa' ? linkedInProfileUrl(certificate) : linkedInShareUrl(certificate)" target="_blank" rel="noopener">
                  {{ type.holder === 'pessoa' ? 'Adicionar ao LinkedIn' : 'Publicar no LinkedIn' }}
                </SButton>
              </div>
            </div>
            <div class="lg:col-span-7">
              <h3 class="text-sm font-medium">No site, com link para esta página</h3>
              <pre class="mt-3 overflow-x-auto border border-line p-4 font-mono text-xs whitespace-pre-wrap text-fg-muted">{{ embedCode(certificate) }}</pre>
              <SButton size="sm" class="mt-3" @click="copy">{{ copied ? 'Copiado' : 'Copiar código' }}</SButton>
            </div>
          </div>
        </template>
      </template>

      <div v-else class="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <p class="font-mono text-sm text-fg-subtle">{{ code }}</p>
          <p class="mt-4 max-w-xl text-lg text-fg-muted">Confira se o código foi digitado como está no crachá. Se alguém apresentou este código a você como um certificado da 4o4, desconfie e avise a gente.</p>
        </div>
        <CertificateField class="lg:col-span-5 lg:col-start-8" />
      </div>

      <p class="mt-16 text-fg-muted">
        Algo não bate com o que mostraram a você?
        <a :href="`mailto:${site.email}?subject=${encodeURIComponent(`Certificado ${code}`)}`" class="font-mono text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ site.email }}</a>
      </p>
    </div>
  </section>
</template>
