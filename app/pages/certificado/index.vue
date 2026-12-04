<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { certificates, certificateTypes, demo, type CertificateType } from '@/certificates'
import CertificateField from '@/components/CertificateField.vue'
import PassCard from '@/components/PassCard.vue'
import { usePage } from '@/seo'

usePage({ title: 'Confira um certificado da 4o4', description: 'Digite o código do crachá para conferir se o certificado é verdadeiro e se está em dia.', path: '/certificado' })

const holders: Record<CertificateType, string> = { pessoa: 'Pessoa Exemplo', time: 'Empresa Exemplo Ltda.', programa: 'Empresa Exemplo Ltda.' }
// The passes lean to one side and the other down the column, like passes left on a table.
const lean = ['-rotate-3', 'rotate-3']
const types = (Object.keys(certificateTypes) as CertificateType[]).map((id) => ({ id, ...certificateTypes[id], example: import.meta.dev ? certificates.find((certificate) => certificate.type === id && !certificate.revoked)?.code : undefined }))
// The published site shows two examples; development has one per type and every state.
const others = [
  { label: 'um válido', code: demo.valid },
  { label: 'um revogado', code: demo.revoked },
  ...(certificates.length > Object.keys(demo).length ? [{ label: 'um vencido', code: '4o4-ex03-test' }, { label: 'um código que não existe', code: '4o4-0000-0000' }] : []),
]
</script>

<template>
  <section class="mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-10 lg:pt-20 lg:pb-32">
    <p class="text-sm text-fg-muted">Certificado 4o4</p>
    <div class="mt-4 grid items-end gap-x-16 gap-y-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h1 class="display text-5xl md:text-display">Confira um certificado.</h1>
        <p class="mt-6 max-w-xl text-xl text-fg-muted">Um crachá da 4o4 só vale se esta página confirmar. Digite o código que está nele e veja de quem é, o que foi verificado e até quando vale.</p>
      </div>
      <CertificateField class="lg:col-span-5" />
    </div>

    <h2 class="display mt-20 text-3xl md:text-4xl lg:mt-28">O que cada certificado diz.</h2>
    <ol class="mt-8 border-b border-line">
      <li v-for="(type, index) in types" :key="type.id" class="grid items-center gap-x-16 gap-y-8 border-t border-line py-12 lg:grid-cols-12 lg:py-16">
        <div class="flex justify-center lg:col-span-4"><PassCard :type="type.id" :holder="holders[type.id]" :validity="`vale ${type.validity}`" code="4o4-0000-0000" example :class="lean[index % 2]" /></div>
        <div class="lg:col-span-8">
          <p class="font-mono text-xs text-fg-subtle">para {{ type.holder }} · vale {{ type.validity }}</p>
          <h3 class="display mt-2 text-4xl md:text-5xl">{{ type.name }}</h3>
          <p class="mt-4 max-w-xl text-lg text-fg-muted">{{ type.attests }}</p>
          <RouterLink v-if="type.example" :to="`/certificado/${type.example}`" class="mt-4 inline-flex h-11 items-center text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">Ver um exemplo</RouterLink>
        </div>
      </li>
    </ol>
    <p class="mt-6 text-sm text-fg-subtle">
      Veja como fica em um exemplo:
      <template v-for="(other, index) in others" :key="other.code">
        <RouterLink :to="`/certificado/${other.code}`" class="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ other.label }}</RouterLink>{{ index < others.length - 2 ? ', ' : index === others.length - 2 ? ' e ' : '.' }}
      </template>
    </p>
    <p class="mt-10 max-w-2xl text-sm text-fg-subtle">
      Nenhum deles é uma certificação oficial nem uma auditoria. Cada um diz exatamente o que a 4o4 verificou, em que data, e não que a empresa é à prova de ataque.
    </p>
  </section>
</template>
