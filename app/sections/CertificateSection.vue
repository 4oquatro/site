<script setup lang="ts">
import { certificateTypes, type CertificateType } from '@/certificates'
import HangingPass from '@/components/HangingPass.vue'
import SButton from '@/components/SButton.vue'

/** The three certificates as passes hanging from their straps, from the person to the company. Each can be grabbed and let go. */
const holders: Record<CertificateType, string> = { pessoa: 'Pessoa Exemplo', time: 'Empresa Exemplo Ltda.', programa: 'Empresa Exemplo Ltda.' }
const types = (Object.keys(certificateTypes) as CertificateType[]).map((id) => ({ id, ...certificateTypes[id], pass: { type: id, holder: holders[id], validity: `vale ${certificateTypes[id].validity}`, code: '4o4-0000-0000', example: true } }))
</script>

<template>
  <section id="certificado" class="mx-auto w-full max-w-7xl overflow-hidden px-5 py-20 sm:px-10 lg:py-28">
    <p v-reveal class="text-sm text-fg-muted">Certificado 4o4</p>
    <div class="mt-4 grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
      <h2 v-reveal class="display text-4xl md:text-5xl lg:col-span-7">Um crachá com selo, que qualquer um pode conferir.</h2>
      <p v-reveal="1" class="max-w-xl text-lg text-fg-muted lg:col-span-5">
        Quem conclui recebe um crachá com o selo da 4o4: a pessoa que termina o treinamento, a equipe treinada e a empresa que conclui o Programa. Cada um tem um código e uma página pública para um cliente ou auditor conferir.
      </p>
    </div>
    <ol class="mt-12 grid gap-x-8 gap-y-10 lg:mt-16 lg:grid-cols-3">
      <li v-for="type in types" :key="type.id">
        <HangingPass v-bind="type.pass" />
        <p class="font-mono text-xs text-fg-subtle">para {{ type.holder }} · vale {{ type.validity }}</p>
        <h3 class="display mt-2 text-3xl">{{ type.name }}</h3>
        <p class="mt-3 text-lg text-fg-muted">{{ type.attests }}</p>
      </li>
    </ol>
    <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
      <SButton href="/certificado">Conferir um certificado</SButton>
      <p class="text-sm text-fg-subtle">Pegue um crachá e solte. Não é certificação oficial nem auditoria.</p>
    </div>
  </section>
</template>
