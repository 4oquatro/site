<script setup lang="ts">
const SOURCE = 'https://www.verizon.com/business/resources/executivebriefs/dbir-2026-executive-summary.pdf'
const starts = [
  { word: 'Um clique.', detail: 'Num link que parecia do banco, do fornecedor ou do chefe.' },
  { word: 'Uma senha.', detail: 'A mesma de outro site, que vazou sem ninguém ficar sabendo.' },
  { word: 'Um boleto.', detail: 'Igual ao de sempre, com outra conta para receber.' },
]
</script>

<template>
  <section id="crenca" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-32">
    <p v-reveal class="max-w-2xl text-xl text-fg-muted">6 em cada 10 violações envolvem uma pessoa.</p>
    <!-- The number is for organisations of every size, and the line says so. -->
    <p v-reveal class="mt-2 max-w-2xl text-sm text-fg-subtle">
      Fonte:
      <a :href="SOURCE" target="_blank" rel="noopener" class="underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-fg">Verizon, Data Breach Investigations Report 2026</a>
      (62% das violações de dados, empresas de todos os portes).
    </p>
    <ul class="mt-8 lg:mt-12">
      <li v-for="(start, index) in starts" :key="start.word" v-reveal="index" class="group grid items-end gap-x-16 gap-y-2 border-t border-line py-4 lg:grid-cols-12 lg:py-6">
        <span class="display text-[clamp(3.5rem,13vw,11rem)] leading-[0.95] transition-colors duration-fast group-hover:text-brand-fg lg:col-span-9">{{ start.word }}</span>
        <span class="max-w-xs pb-2 text-lg text-fg-muted lg:col-span-3 lg:pb-5">{{ start.detail }}</span>
      </li>
    </ul>
    <p v-reveal class="display mt-10 border-t border-line pt-10 text-3xl md:text-5xl lg:mt-0 lg:pt-16">
      <span class="text-fg-subtle">Não é sobre tecnologia.</span> É sobre pessoas.
    </p>
  </section>
</template>
