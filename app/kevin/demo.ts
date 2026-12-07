import type { Tone } from '@/components/ToneIcon.vue'

/** What the miniature can answer. All of it is made up, and the page says so. */
export interface DemoRow {
  meta: string
  title: string
  tone: Tone
  word: string
}
export type DemoAnswer =
  | { kind: 'score'; sentence: string; score: number; rows: DemoRow[] }
  | { kind: 'verdict'; tone: Tone; word: string; sentence: string; why: string; rows: DemoRow[]; resolve?: boolean }
  | { kind: 'text'; sentence: string; why: string }

export const suggestions: { question: string; answer: DemoAnswer }[] = [
  {
    question: 'Como estou hoje?',
    answer: {
      kind: 'score',
      sentence: 'Duas coisas precisam de você.',
      score: 62,
      rows: [
        { meta: '−12', title: 'Hoje alguém consegue mandar e-mail como se fosse vocês.', tone: 'danger', word: 'Perigo' },
        { meta: '−8', title: 'Senhas de três contas deste domínio apareceram em vazamentos.', tone: 'warning', word: 'Atenção' },
        { meta: '0', title: 'Seu site está no ar e o cadeado de segurança está em dia.', tone: 'success', word: 'Tudo certo' },
      ],
    },
  },
  {
    question: 'Este boleto é verdadeiro?',
    answer: {
      kind: 'verdict',
      tone: 'danger',
      word: 'Golpe',
      sentence: 'Este boleto não vai para quem diz.',
      why: 'O nome é o do seu fornecedor, mas quem recebe é outra empresa. Não pague antes de confirmar por telefone.',
      rows: [
        { meta: '01', title: 'O beneficiário não é a empresa que aparece no boleto.', tone: 'danger', word: 'Perigo' },
        { meta: '02', title: 'O valor é o de sempre; só a conta mudou.', tone: 'warning', word: 'Atenção' },
      ],
      resolve: true,
    },
  },
  {
    question: 'Tem alguém usando minha marca?',
    answer: {
      kind: 'verdict',
      tone: 'warning',
      word: 'Atenção',
      sentence: 'Um domínio parecido com o seu foi registrado.',
      why: 'Ainda não envia e-mail nem tem site. Se começar a enviar, eu aviso.',
      rows: [{ meta: 'há 4 dias', title: 'suaempresa-pagamentos.com.br', tone: 'warning', word: 'Vale olhar' }],
    },
  },
]

export const fallback: DemoAnswer = {
  kind: 'text',
  sentence: 'Aqui eu só mostro exemplos.',
  why: 'No Kevin de verdade eu respondo sobre a sua empresa. Você informa o domínio e eu faço a primeira leitura.',
}
