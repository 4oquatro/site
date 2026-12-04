import { today } from '#shared/blog'

/**
 * The certificates the 4o4 issues and the page where anyone checks one.
 * No certificate has been issued yet. The published site carries two of the examples below, a valid and a revoked one,
 * so anyone can see how the check works; every other code answers "not found". Development has them all.
 * Examples are tagged as such on the page and use made-up holders. The real version will ask a
 * certificate service when the page opens, so a revoked or expired one shows as such at once.
 */
export const certificateTypes = {
  pessoa: {
    name: 'Conclusão de treinamento',
    holder: 'pessoa',
    attests: 'A pessoa concluiu o treinamento de segurança da 4o4.',
    checked: ['Treinamento concluído.', 'Avaliação final feita.'],
    validity: '24 meses',
  },
  time: {
    name: 'Time treinado',
    holder: 'equipe',
    attests: 'A equipe fez o treinamento da 4o4 e participou do golpe simulado.',
    checked: ['Treinamento concluído pela parte da equipe informada abaixo.', 'Teste de golpe simulado aplicado depois do treinamento.', 'Quem entrou depois da data de emissão não está coberto.'],
    validity: '12 meses',
  },
  programa: {
    name: 'Programa 4o4',
    holder: 'empresa',
    attests: 'A empresa concluiu a correção, o novo teste e o treinamento do Programa 4o4, e segue com o contrato ativo.',
    checked: ['Correção e novo teste de invasão concluídos.', 'Equipe treinada.', 'Contrato ativo: o certificado deixa de valer se ele for encerrado.'],
    validity: 'enquanto o contrato durar',
  },
} as const

export type CertificateType = keyof typeof certificateTypes

export interface Certificate {
  /** Lower case, as in the address: /certificado/<code>. */
  code: string
  type: CertificateType
  /** The company, or the person. A person's name is public only with their consent. */
  holder: string
  /** What exactly was covered: the scope of a test, how much of the team was trained. */
  scope: string
  /** YYYY-MM-DD */
  issued: string
  validUntil: string
  /** Taken back by the 4o4 before its end: the maintenance stopped, or the seal was misused. */
  revoked?: boolean
  /** Made up, to show how the check works. Its page says so and offers nothing to download or embed. */
  example?: boolean
}

const examples: Certificate[] = ([
  { code: '4o4-ex04-prog', type: 'programa', holder: 'Empresa Exemplo Ltda.', scope: 'Programa completo, com contrato ativo.', issued: '2026-11-10', validUntil: '2027-11-10' },
  { code: '4o4-ex02-time', type: 'time', holder: 'Empresa Exemplo Ltda.', scope: '18 de 20 pessoas concluíram o treinamento.', issued: '2026-10-20', validUntil: '2027-10-20' },
  { code: '4o4-ex03-test', type: 'time', holder: 'Empresa Exemplo Ltda.', scope: '12 de 15 pessoas concluíram o treinamento.', issued: '2025-09-30', validUntil: '2026-09-30' },
  { code: '4o4-ex05-pess', type: 'pessoa', holder: 'Pessoa Exemplo', scope: 'Treinamento de segurança para equipes, pela Empresa Exemplo Ltda.', issued: '2026-10-20', validUntil: '2028-10-20' },
  { code: '4o4-ex06-revg', type: 'programa', holder: 'Outra Empresa Exemplo Ltda.', scope: 'Programa completo. O contrato foi encerrado.', issued: '2026-03-01', validUntil: '2027-03-01', revoked: true },
] satisfies Certificate[]).map((certificate) => ({ ...certificate, example: true }))

/** The examples the published site shows. */
export const demo = { valid: '4o4-ex04-prog', revoked: '4o4-ex06-revg' }
export const certificates = import.meta.dev ? examples : examples.filter((certificate) => Object.values(demo).includes(certificate.code))

export const CODE = /^4o4-[a-z0-9]{4}-[a-z0-9]{4}$/
export const toCode = (text: string) => text.trim().toLowerCase()
export const findCertificate = (code: string) => certificates.find((certificate) => certificate.code === code)

export type CertificateStatus = 'valid' | 'expired' | 'revoked' | 'unknown'
export const statusOf = (certificate?: Certificate): CertificateStatus => (!certificate ? 'unknown' : certificate.revoked ? 'revoked' : certificate.validUntil < today() ? 'expired' : 'valid')

/** Status is a glyph and a word, never colour alone. */
export const statuses = {
  valid: { tone: 'success', word: 'Válido.', line: 'Este certificado é verdadeiro e está em dia.' },
  expired: { tone: 'warning', word: 'Vencido.', line: 'Este certificado é verdadeiro, mas o prazo dele acabou. Ele não diz mais nada sobre a empresa hoje.' },
  revoked: { tone: 'danger', word: 'Revogado.', line: 'A 4o4 retirou este certificado antes do fim do prazo. Ele não vale mais.' },
  unknown: { tone: 'danger', word: 'Não encontrado.', line: 'Não existe certificado da 4o4 com este código.' },
} as const
