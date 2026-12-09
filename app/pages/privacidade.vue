<script setup lang="ts">
import { analyticsOn } from '@/analytics'
import { usePage } from '@/seo'
import { site } from '@/site'

usePage({ title: 'Privacidade — 4o4', description: 'O que a 4o4 faz com os dados de quem visita o site e de quem escreve para ela.', path: '/privacidade' })

const topics = [
  { title: 'Quem responde', body: `A 4o4 é a responsável pelos dados tratados neste site. O encarregado de dados é Gustavo Gebhardt, e o canal é ${site.email}.` },
  { title: 'Quais dados', body: `Este site não tem formulário de cadastro e não usa cookies de publicidade.\n\nAs visitas são contadas pelo Umami, um programa de contagem que roda no nosso próprio servidor, e não um serviço de outra empresa. Ele não usa cookies e não guarda nada no seu aparelho. Ele registra as páginas vistas, os cliques nos botões de contato, de onde veio a visita (o site de origem e o nome da campanha), o tamanho da tela, o idioma, o navegador, o sistema, o tipo de aparelho e a localização aproximada (país, região e cidade). O seu endereço de IP serve para calcular essa localização e um código da visita (um número que é trocado todo mês); o IP não fica guardado no registro da visita. Se o seu navegador estiver com a opção "não rastrear" ligada, o Umami não conta a sua visita.\n\n${analyticsOn ? 'Se você aceitar, o Google Analytics também conta as páginas e os cliques, com cookies próprios dele; se recusar, ele não é carregado. A escolha pode ser mudada no rodapé, em "Escolha de cookies".\n\n' : ''}A demonstração do Kevin roda no seu navegador: o que você digita nela não é enviado a lugar nenhum.` },
  { title: 'O que fica no seu aparelho', body: `Três coisas, guardadas no seu próprio navegador: a escolha de tema claro ou escuro, a sua resposta sobre o Google Analytics e qual versão da página inicial você viu (o site tem duas, e você vê sempre a mesma). Se você chegou por um link de campanha, o nome da campanha fica guardado no seu navegador só durante a visita. O Umami também registra esse nome, no nosso servidor, como explicado em "Quais dados".${site.bookingUrl ? ' Se você abrir a agenda do Raio-X, a versão da página e o nome da campanha vão junto para o Cal.com, como explicamos abaixo.' : ''}` },
  { title: 'Quando você escreve para nós', body: `Recebemos o que você mandar por e-mail: seu endereço, seu nome e o que contar sobre a empresa. Usamos isso para responder ao seu pedido, e para mais nada. A base legal é o seu próprio pedido de contato (LGPD, art. 7º, V).${site.bookingUrl ? ' Se você pedir o Raio-X, a agenda é do Cal.com: ela é carregada do Cal.com na página "Peça o seu Raio-X" e, em uma das versões, também no fim da página inicial e das páginas por setor. Esse carregamento não depende da sua escolha sobre o Google Analytics. O que você preencher nela (nome, e-mail, empresa) fica também com o Cal.com, que envia a confirmação. Ao abrir a agenda, aqui ou em outra aba, o site passa ao Cal.com qual versão da página inicial você viu e o nome da campanha, se houver. Se você marcar o Raio-X, essas duas informações ficam com a reserva, visíveis só para a 4o4, e servem apenas para sabermos de onde veio o pedido.' : ''}` },
  { title: 'Com quem dividimos', body: `Não vendemos seus dados. Usamos serviços de terceiros para atender você: o serviço de e-mail${site.bookingUrl ? ', o Cal.com (agenda), o Google Meet (vídeo da conversa)' : ''}${analyticsOn ? ' e, se você aceitar, o Google Analytics' : ''}. A contagem do Umami fica no nosso servidor.` },
  { title: 'Por quanto tempo', body: 'Enquanto durar a conversa. Se ela não seguir, apagamos o contato em até 12 meses. Você pode pedir a exclusão antes disso, a qualquer momento.' },
]
</script>

<template>
  <article class="mx-auto w-full max-w-7xl px-5 pt-8 pb-24 sm:px-10 lg:pt-16">
    <p class="text-sm text-fg-muted">Privacidade</p>
    <h1 class="display mt-4 max-w-4xl text-5xl md:text-display">Usamos o seu contato só para responder a você.</h1>
    <p class="mt-6 max-w-xl text-xl text-fg-muted">Contamos as visitas ao site para ver quais páginas ajudam. Abaixo está o que é guardado, e por quê.</p>
    <dl class="mt-16 border-b border-line">
      <div v-for="topic in topics" :key="topic.title" class="grid gap-x-16 gap-y-2 border-t border-line py-6 lg:grid-cols-12">
        <dt class="display text-2xl lg:col-span-4">{{ topic.title }}</dt>
        <dd class="max-w-2xl text-lg whitespace-pre-line text-fg-muted lg:col-span-8">{{ topic.body }}</dd>
      </div>
      <div class="grid gap-x-16 gap-y-2 border-t border-line py-6 lg:grid-cols-12">
        <dt class="display text-2xl lg:col-span-4">Seus direitos</dt>
        <dd class="max-w-2xl text-lg text-fg-muted lg:col-span-8">
          Você pode pedir para ver, corrigir ou apagar seus dados escrevendo para
          <a :href="`mailto:${site.email}`" class="font-mono text-base text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">{{ site.email }}</a>.
        </dd>
      </div>
    </dl>
  </article>
</template>
