<script setup lang="ts">
import { definePageMeta } from '#imports'
import { useRoute } from 'vue-router'
import { posts } from '@/blog'
import PostList from '@/components/PostList.vue'
import SButton from '@/components/SButton.vue'
import CasesSection from '@/sections/CasesSection.vue'
import CertificateSection from '@/sections/CertificateSection.vue'
import ContactBrief from '@/sections/ContactBrief.vue'
import ContactCalendar from '@/sections/ContactCalendar.vue'
import DoubtsSection from '@/sections/DoubtsSection.vue'
import HeroCentered from '@/sections/HeroCentered.vue'
import HeroFlow from '@/sections/HeroFlow.vue'
import KevinSection from '@/sections/KevinSection.vue'
import SectorRisks from '@/sections/SectorRisks.vue'
import StepsSection from '@/sections/StepsSection.vue'
import StopCost from '@/sections/StopCost.vue'
import { useHomeVersion } from '@/home'
import { findSector } from '@/sectors'
import { organization, usePage } from '@/seo'
import NotFound from '@/components/NotFound.vue'

definePageMeta({ red: true })

/**
 * The site, told to one sector. The words come from the sector's file; the service and the steps are the same everywhere.
 * Like the home, it comes in the two versions under test (see app/home.ts): the opening and the contact block change.
 */
const only = useHomeVersion()
const sector = findSector(String(useRoute().params.sector))
// Posts say which sectors they are for (`sectors` in their header).
const reading = sector ? posts.filter((post) => post.sectors.includes(sector.slug)).slice(0, 4) : []

if (sector) {
  usePage({
    title: sector.title,
    description: sector.description,
    path: `/para/${sector.slug}`,
    data: [
      organization,
      { '@type': 'Service', name: `Cibersegurança para ${sector.name}`, serviceType: 'Consultoria de cibersegurança', description: sector.description, audience: { '@type': 'BusinessAudience', name: sector.name }, provider: { '@id': organization['@id'] } },
      { '@type': 'FAQPage', mainEntity: sector.doubts.map((doubt) => ({ '@type': 'Question', name: doubt.say.replace(/"/g, ''), acceptedAnswer: { '@type': 'Answer', text: doubt.answer } })) },
    ],
  })
}
</script>

<template>
  <template v-if="sector">
    <div v-if="only !== '2'" class="home-1"><HeroCentered :kicker="`Para ${sector.name}`" :headline="sector.headline" :lead="sector.lead" /></div>
    <div v-if="only !== '1'" class="home-2"><HeroFlow :kicker="`Para ${sector.name}`" :headline="sector.headline" :lead="sector.lead" /></div>
    <SectorRisks :sector="sector" />
    <StepsSection />
    <KevinSection :questions="sector.questions" />
    <StopCost v-if="sector.stopCost" :cost="sector.stopCost" />
    <CasesSection :cases="sector.cases" />
    <CertificateSection />
    <DoubtsSection :doubts="sector.doubts" />
    <section v-if="reading.length" class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <h2 v-reveal class="display max-w-3xl text-4xl md:text-5xl">Para ler antes de precisar.</h2>
        <SButton href="/blog" variant="ghost">Ver todos os textos</SButton>
      </div>
      <PostList v-reveal :posts="reading" class="mt-10 lg:mt-12" />
    </section>
    <div id="contato">
      <div v-if="only !== '2'" class="home-1"><ContactCalendar :shown="only === '1'" :topic="sector.name" /></div>
      <div v-if="only !== '1'" class="home-2"><ContactBrief :topic="sector.name" /></div>
    </div>
  </template>
  <NotFound v-else />
</template>
