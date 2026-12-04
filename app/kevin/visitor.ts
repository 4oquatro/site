import { ref } from 'vue'

/** The address the visitor typed in the field at the top. The miniature of Kevin wears it instead of "suaempresa.com.br". */
export const visitorDomain = ref('')

/** "https://www.Empresa.com.br/contato" → "empresa.com.br". Empty when it is not an address. */
export function toDomain(text: string) {
  const domain = text.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').replace(/[/?#].*$/, '')
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain) ? domain : ''
}
