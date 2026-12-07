<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { definePageMeta } from '#imports'
import { organization, SITE_URL, usePage } from '@/seo'
import { useHomeVersion } from '@/home'
import BeliefSection from '@/sections/BeliefSection.vue'
import BlogSection from '@/sections/BlogSection.vue'
import CertificateSection from '@/sections/CertificateSection.vue'
import ContactBrief from '@/sections/ContactBrief.vue'
import ContactCalendar from '@/sections/ContactCalendar.vue'
import DoubtsSection from '@/sections/DoubtsSection.vue'
import HeroCentered from '@/sections/HeroCentered.vue'
import HeroFlow from '@/sections/HeroFlow.vue'
import KevinSection from '@/sections/KevinSection.vue'
import StepsSection from '@/sections/StepsSection.vue'
import WorkSection from '@/sections/WorkSection.vue'

/**
 * The home has two versions under test (see app/home.ts): they differ in the opening and in the contact block.
 * Both are in the page's HTML and the one not drawn for this visitor is hidden by CSS before the first paint,
 * so the published file is the same for everyone and nothing jumps when the page starts running.
 */
// The clients section holds made-up logos and a made-up testimonial: it exists in development only, and its code is not even in the published files.
const ClientsSection = import.meta.dev ? defineAsyncComponent(() => import('@/sections/ClientsSection.vue')) : null
const only = useHomeVersion()

definePageMeta({ red: true })

const question = (name: string, text: string) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })
const service = (name: string, serviceType: string, description: string) => ({ '@type': 'Service', name, serviceType, description, provider: { '@id': organization['@id'] } })

usePage({
  title: '4o4 — Cibersegurança para empresas de 20 a 150 pessoas',
  description: 'Raio-X sem custo: uma conversa de 30 minutos, por vídeo, e até 3 pontos de atenção da sua empresa.',
  path: '/',
  data: [
    organization,
    { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: '4o4', inLanguage: 'pt-BR', publisher: { '@id': organization['@id'] } },
    service('Diagnóstico 4o4', 'Diagnóstico de cibersegurança', 'Diagnóstico de escopo e preço fechados: levantamento de computadores, contas, e-mail e acessos, teste de invasão com autorização por escrito, nota de 0 a 100, os problemas por ordem de importância, quanto cada um pode custar em reais e quanto custa corrigir.'),
    service('Programa 4o4', 'Programa de cibersegurança', 'Corrige, treina e acompanha: correção guiada com o TI, novo teste de invasão, palestras, treinamentos, campanhas de golpe simulado e acompanhamento da rede e dos acessos.'),
    {
      '@type': 'FAQPage',
      mainEntity: [
        question('Somos pequenos demais para isso?', 'Muitos ataques são automáticos: o robô não escolhe por tamanho. E uma empresa pequena também é o caminho para chegar no cliente grande dela.'),
        question('Meu TI já cuida. Preciso da 4o4?', 'A 4o4 não substitui o TI: confere, com autorização, o que ele montou e ajuda a fechar o que faltar.'),
        question('É caro?', 'O Raio-X não tem custo. Depois, cada passo tem preço e entregas combinados antes de começar. Se a empresa assinar o Programa em até 30 dias da entrega do Diagnóstico, o valor do Diagnóstico é abatido por inteiro.'),
      ],
    },
  ],
})
</script>

<template>
  <div v-if="only !== '2'" class="home-1"><HeroCentered /></div>
  <div v-if="only !== '1'" class="home-2"><HeroFlow /></div>
  <BeliefSection />
  <WorkSection />
  <StepsSection />
  <KevinSection />
  <component :is="ClientsSection" v-if="ClientsSection" />
  <DoubtsSection />
  <CertificateSection />
  <BlogSection />
  <div id="contato">
    <div v-if="only !== '2'" class="home-1"><ContactCalendar :shown="only === '1'" /></div>
    <div v-if="only !== '1'" class="home-2"><ContactBrief /></div>
  </div>
</template>
