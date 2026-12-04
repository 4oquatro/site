import { SITE_URL } from '#shared/blog'
import { certificateTypes, type Certificate } from '.'

/** Ways a valid certificate leaves this page: as a file, as a snippet for the holder's site, and on LinkedIn. */
export const certificateUrl = (certificate: Certificate) => `${SITE_URL}/certificado/${certificate.code}`
const label = (certificate: Certificate) => `Selo 4o4: ${certificateTypes[certificate.type].name}`

/** What the holder pastes into their own site: the badge, always as a link to the page that confirms it. */
export const embedCode = (certificate: Certificate) =>
  `<a href="${certificateUrl(certificate)}" target="_blank" rel="noopener"><img src="${SITE_URL}/selos/${certificate.type}.svg" alt="${label(certificate)}. Clique para conferir." width="152" height="136"></a>`

/** The badge file itself: SVG for sites (sharp at any size); PNG for LinkedIn, slides and e-mail, on a transparent background. */
export function downloadBadge(certificate: Certificate, format: 'svg' | 'png') {
  const link = document.createElement('a')
  link.href = `/selos/${certificate.type}.${format}`
  link.download = `selo-4o4-${certificate.type}.${format}`
  link.click()
}

/** LinkedIn's own "add to profile" form, already filled in. For a person's certificate. */
export function linkedInProfileUrl(certificate: Certificate) {
  const [issueYear, issueMonth] = certificate.issued.split('-').map(Number)
  const [expirationYear, expirationMonth] = certificate.validUntil.split('-').map(Number)
  const fields = { startTask: 'CERTIFICATION_NAME', name: `${certificateTypes[certificate.type].name} (4o4)`, organizationName: '4o4', issueYear, issueMonth, expirationYear, expirationMonth, certUrl: certificateUrl(certificate), certId: certificate.code }
  return `https://www.linkedin.com/profile/add?${new URLSearchParams(Object.entries(fields).map(([key, value]) => [key, String(value)]))}`
}
/** A post with the link to the certificate. For a company. */
export const linkedInShareUrl = (certificate: Certificate) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(certificateUrl(certificate))}`
