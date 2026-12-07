<script setup lang="ts">
import icon4o4 from '@/assets/brand/4o4-icon.svg'
import BigPixels from '@/components/BigPixels.vue'
import ExampleTag from '@/components/ExampleTag.vue'
import SButton from '@/components/SButton.vue'
import ToneIcon from '@/components/ToneIcon.vue'
import KevinLogo from '@/kevin/KevinLogo.vue'
import KevinStage from '@/kevin/KevinStage.vue'
import { marks } from '@/kevin/pixels'
import { organization, SITE_URL, usePage } from '@/seo'
import { site } from '@/site'

/** Kevin's own page, in his voice: first person, black stage, his red. */
const does = [
  { title: 'Dou uma nota de 0 a 100.', detail: 'Com o que puxa a nota para baixo, em ordem de peso, e como ela anda mês a mês.' },
  { title: 'Aviso quando uma senha vaza.', detail: 'Procuro os e-mails do seu domínio em vazamentos. Mostro a fonte, a data e o tipo de dado, nunca a senha.' },
  { title: 'Digo se uma mensagem é golpe.', detail: 'Cole o texto, o link ou o e-mail, ou anexe um print. Eu marco os sinais no próprio conteúdo e explico o porquê.' },
  { title: 'Confiro o boleto e o Pix antes de você pagar.', detail: 'Mostro quem recebe de verdade e o que não bate. Não digo "pode pagar": digo o que encontrei.' },
  { title: 'Vejo se dá para mandar e-mail no seu nome.', detail: 'Confiro a proteção do domínio contra falsificação e deixo pronto o que pedir ao TI.' },
  { title: 'Fico de olho no seu site.', detail: 'Se está no ar, se o certificado está em dia e se algum código estranho apareceu na página.' },
  { title: 'Procuro quem está usando a sua marca.', detail: 'Domínios parecidos recém-registrados, perfis e anúncios falsos com o nome da empresa.' },
  { title: 'Guardo tudo numa linha do tempo.', detail: 'O que encontrei, quando, e um resumo do mês para você mostrar a um sócio ou a um cliente.' },
]
const limits = [
  { title: 'Não corrijo sozinho.', detail: 'Eu detecto e explico. A correção séria é com a 4o4, pelo botão "Resolver com a 4o4".' },
  { title: 'Não invado nem testo a sua rede.', detail: 'Uso só o que é público ou o que você mesmo me mostra. Teste de verdade é com a 4o4, com autorização por escrito.' },
  { title: 'Não mostro senhas.', detail: 'Nem senha, nem dado de cartão, nem o conteúdo de um vazamento.' },
  { title: 'Não sou garantia.', detail: 'Não encontrar sinais de golpe não quer dizer que é seguro. Eu digo o que vi e o que fazer.' },
]
const plans = [
  { name: 'Free', terms: 'Gratuito', lead: 'Já serve sozinho.', items: ['A primeira leitura da empresa, com nota', 'Verificação de mensagem, boleto e Pix, com limite por dia', 'Perguntas ao Kevin, com limite por dia', 'Modo incidente e chamada à 4o4'], highlight: false },
  { name: 'Pro', terms: 'Em breve', lead: 'Mais completo, com 5 vezes o limite do Free.', items: ['5 vezes o limite de mensagens e verificações do Free', 'Histórico completo e relatório mensal', 'Monitoramento mais profundo de vazamentos e de marca', 'Modo incidente e chamada à 4o4'], highlight: true },
]

usePage({
  title: 'Kevin — o assistente de cibersegurança com inteligência artificial da 4o4',
  description: 'O Kevin vigia o domínio, o e-mail e o site da empresa, confere boleto, Pix e mensagens suspeitas, avisa sobre senhas vazadas e explica tudo sem jargão. Gratuito no plano Free.',
  path: '/kevin',
  card: { file: 'og-kevin.png', alt: '4o4. Sou o Kevin. Assistente de cibersegurança com inteligência artificial, da 4o4.' },
  data: [
    organization,
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/kevin#app`,
      name: 'Kevin',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Web',
      url: `${SITE_URL}/kevin`,
      description: 'Assistente de cibersegurança com inteligência artificial para pequenas e médias empresas: nota de segurança, monitor de vazamentos, verificador de mensagem, boleto e Pix, saúde do domínio e do site, alertas de marca e modo incidente.',
      publisher: { '@id': organization['@id'] },
    },
  ],
})
</script>

<template>
  <!-- Opening: he introduces himself. The living mark is the large object. -->
  <section class="relative overflow-hidden">
    <BigPixels :rows="marks.visor.rows" class="-top-[10%] -right-[45%] h-[120%] text-neutral-soft lg:-right-[14%]" />
    <div class="relative mx-auto grid w-full max-w-7xl items-center gap-x-16 gap-y-12 px-5 pt-10 pb-20 sm:px-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:pb-24">
      <div class="lg:col-span-7">
        <p class="flex items-center gap-3 text-sm text-fg-muted">
          <span>powered by</span>
          <img :src="icon4o4" alt="4o4" class="size-6" />
        </p>
        <h1 class="display mt-6 text-[clamp(4rem,13vw,10rem)] leading-[0.95]">Sou o Kevin.</h1>
        <p class="mt-8 max-w-xl text-xl text-fg-muted">
          Sou o assistente de cibersegurança com inteligência artificial da 4o4. Fico de olho na segurança da sua empresa o tempo todo. Vigio o domínio, o e-mail e o site, confiro mensagens e pagamentos suspeitos, aviso quando algo aparece e explico o que fazer.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <SButton v-if="site.kevinUrl" :href="site.kevinUrl" variant="primary" size="lg">Abrir o Kevin</SButton>
          <SButton href="#experimente" :variant="site.kevinUrl ? 'secondary' : 'primary'" size="lg">Ver demonstração</SButton>
        </div>
      </div>
      <div class="lg:col-span-5">
        <KevinLogo state="idle" label="Logo do Kevin" class="ml-auto w-2/3 shadow-lg lg:w-full" />
      </div>
    </div>
  </section>

  <!-- The product itself, small. -->
  <section id="experimente" class="scroll-mt-6 overflow-hidden">
    <div class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid gap-x-16 gap-y-6 lg:grid-cols-12">
      <h2 v-reveal class="display text-5xl md:text-display lg:col-span-7">Tudo num campo só.</h2>
      <p v-reveal="1" class="max-w-xl self-end text-lg text-fg-muted lg:col-span-5">
        Não tenho menu nem telas. Você pergunta, cola ou anexa no mesmo lugar, e eu respondo embaixo. Pode testar: as respostas daqui são exemplos.
      </p>
    </div>
    <KevinStage v-reveal class="mt-4" />
    </div>
  </section>

  <!-- What he does. -->
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <p v-reveal class="text-sm text-fg-muted">O que eu faço</p>
    <h2 v-reveal class="display mt-4 max-w-5xl text-5xl md:text-display">Oito coisas, o dia inteiro.</h2>
    <ol class="mt-12 border-b border-line lg:mt-16">
      <li v-for="(item, index) in does" :key="item.title" v-reveal="index % 4" class="grid items-baseline gap-x-16 gap-y-2 border-t border-line py-6 lg:grid-cols-12 lg:py-8">
        <span class="font-mono text-xs text-fg-subtle lg:col-span-1">0{{ index + 1 }}</span>
        <span class="display text-3xl md:text-4xl lg:col-span-6">{{ item.title }}</span>
        <span class="max-w-xl text-lg text-fg-muted lg:col-span-5">{{ item.detail }}</span>
      </li>
    </ol>
  </section>

  <!-- When it goes wrong. Danger has its own colour, apart from the brand red. -->
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <div class="grid items-end gap-x-16 gap-y-8 border-t-2 border-danger pt-10 lg:grid-cols-12 lg:pt-16">
      <div class="lg:col-span-7">
        <p v-reveal class="flex items-center gap-3 text-sm font-medium text-danger"><ToneIcon tone="danger" size="lg" />Modo incidente</p>
        <h2 v-reveal class="display mt-6 text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95]">Aconteceu um incidente?</h2>
      </div>
      <div class="lg:col-span-5">
        <p v-reveal="1" class="max-w-xl text-xl text-fg-muted">
          Clicou num link, clonaram o WhatsApp, pediram resgate. Eu abro um passo a passo calmo, em tela cheia, e você pode chamar a 4o4 dali mesmo.
        </p>
        <p v-reveal="2" class="mt-4 max-w-xl text-fg-subtle">Funciona para qualquer pessoa, mesmo sem conta.</p>
      </div>
    </div>
  </section>

  <!-- What he does not do: a paper block. -->
  <section data-theme="light" class="relative overflow-hidden bg-canvas">
    <BigPixels :rows="marks.k.rows" class="-right-[30%] -bottom-[10%] h-[80%] text-neutral-soft lg:right-[2%]" />
    <div class="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-32">
      <p v-reveal class="text-sm text-fg-muted">Para ser honesto</p>
      <h2 v-reveal class="display mt-4 max-w-5xl text-5xl md:text-display">O que eu não faço.</h2>
      <ul class="mt-12 border-b border-line lg:mt-16">
        <li v-for="(item, index) in limits" :key="item.title" v-reveal="index" class="grid items-baseline gap-x-16 gap-y-2 border-t border-line py-6 lg:grid-cols-12 lg:py-8">
          <span class="display text-3xl md:text-4xl lg:col-span-6">{{ item.title }}</span>
          <span class="max-w-xl text-lg text-fg-muted lg:col-span-6">{{ item.detail }}</span>
        </li>
      </ul>
      <p v-reveal class="mt-8 max-w-2xl text-lg text-fg-muted">Sou uma das formas de começar com a 4o4. O Diagnóstico e o Programa continuam sendo trabalho de gente.</p>
      <SButton v-reveal :href="site.talk" class="mt-6">{{ site.cta }}</SButton>
    </div>
  </section>

  <!-- Plans. No prices are published until they are decided. -->
  <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
    <p v-reveal class="text-sm text-fg-muted">Planos</p>
    <h2 v-reveal class="display mt-4 max-w-5xl text-5xl md:text-display">Comece de graça.</h2>
    <ul class="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-2">
      <li v-for="(plan, index) in plans" :key="plan.name" v-reveal="index" class="border-t-2 pt-5" :class="plan.highlight ? 'border-brand-fg' : 'border-line-strong'">
        <div class="flex items-baseline justify-between gap-4">
          <h3 class="display text-4xl md:text-5xl">{{ plan.name }}</h3>
          <ExampleTag v-if="plan.highlight">{{ plan.terms }}</ExampleTag>
          <span v-else class="text-sm font-medium">{{ plan.terms }}</span>
        </div>
        <p class="mt-3 text-lg text-fg-muted">{{ plan.lead }}</p>
        <ul class="mt-6 border-b border-line">
          <li v-for="item in plan.items" :key="item" class="border-t border-line py-3">{{ item }}</li>
        </ul>
        <!-- Until Kevin has an address, the Free plan leads to what works today: the demonstration on this page. -->
        <SButton v-if="!plan.highlight" :href="site.kevinUrl || '#experimente'" class="mt-6">{{ site.kevinUrl ? 'Abrir o Kevin' : 'Ver demonstração' }}</SButton>
      </li>
    </ul>
    <p v-reveal class="mt-8 max-w-2xl text-sm text-fg-subtle">A 4o4 não é um plano do Kevin: é o serviço, e chamar a 4o4 vale em qualquer plano.</p>
  </section>

  <!-- Way in. -->
  <section data-theme="red" class="relative overflow-hidden bg-canvas">
    <BigPixels :rows="marks.k.rows" class="-top-[10%] -right-[25%] h-[130%] text-red-700 lg:right-[6%]" />
    <div class="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-10 lg:py-32">
      <h2 v-reveal class="display max-w-5xl text-[clamp(2.5rem,7vw,6rem)] leading-[0.95]">Quer saber como está o domínio da sua empresa?</h2>
      <p v-reveal="1" class="mt-8 max-w-xl text-xl text-fg-muted">No Raio-X, a 4o4 olha, só com informação pública, o domínio e o e-mail da empresa. {{ site.ctaNote }}</p>
      <div v-reveal="2" class="mt-8 flex flex-wrap gap-3">
        <SButton v-if="site.kevinUrl" :href="site.kevinUrl" variant="primary" size="lg">Abrir o Kevin</SButton>
        <SButton :href="site.talk" :variant="site.kevinUrl ? 'secondary' : 'primary'" size="lg">{{ site.cta }}</SButton>
      </div>
    </div>
  </section>
</template>
