const bookingUrl = (import.meta.env.VITE_BOOKING_URL as string | undefined) ?? ''
/** A Cal.com calendar can be shown on the site itself, on /conversa. Any other scheduling service is only linked. */
const canBook = bookingUrl.startsWith('https://cal.com/')

/** Where the site sends people. The only place to change an address. */
export const site = {
  /** Public address of Kevin. Empty until it has one: the buttons then lead to the demo on this page. */
  kevinUrl: (import.meta.env.VITE_KEVIN_URL as string | undefined) ?? '',
  email: 'contato@4o4.com.br',
  /** The one invitation of the site: a free 30-minute call, after which the company gets up to three points of attention. */
  cta: 'Pedir Raio-X',
  ctaNote: '30 minutos, por vídeo, sem custo e sem compromisso.',
  /** Under the buttons of the first screen: what the Raio-X is and what comes out of it. */
  ctaExplained: 'Raio-X: uma conversa de 30 minutos, por vídeo e sem custo. Em até 5 dias úteis, você recebe até 3 pontos de atenção da sua empresa e o próximo passo.',
  /** Shown in the footer only, and not on Kevin's page: Kevin does not say where the 4o4 is from. */
  city: 'Nova Petrópolis, RS',
  /** Link of the scheduling page (Cal.com, Calendly or Google Calendar). Empty leaves the buttons pointing at the contact block. */
  bookingUrl,
  canBook,
  /** Where "talk to the 4o4" leads: the page with the calendar, or the contact block while there is no calendar. */
  talk: canBook ? '/conversa' : '/#contato',
  /** The same, from a page that has its own contact block. */
  talkHere: canBook ? '/conversa' : '#contato',
  /** Legal name and CNPJ, shown at the bottom of every page once filled in. */
  legalName: '',
  cnpj: '',
  /** The visit counter on the 4o4's own server (Umami). The ID is not a secret: it is in the HTML of every page. */
  umami: { script: 'https://stats.4o4.com.br/script.js', id: '87e4f12d-59c5-4ac0-b531-3d63aa66152c', domains: '4o4.com.br' },
  /** Country and area code plus number, digits only. Empty hides the WhatsApp button. */
  whatsapp: (import.meta.env.VITE_WHATSAPP as string | undefined) ?? '',
}
