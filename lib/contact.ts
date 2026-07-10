/**
 * Single source of truth for all contact data displayed across the site.
 * Imported by: app/layout.tsx (schema.org), components/home/contact-cta.tsx,
 * components/site-footer.tsx, components/whatsapp-button.tsx.
 */

export const STUDIO = {
  name: 'Froimovici & Asociados',
  legalName: 'Froimovici & Asociados',
  foundingYear: 2000,
} as const

export const ADDRESS = {
  street: 'Av. Corrientes 1464, Piso 17, Of. 1703',
  building: 'Edificio Lex Tower',
  city: 'Ciudad Autónoma de Buenos Aires',
  region: 'CABA',
  postalCode: '1042',
  country: 'AR',
  /** One-line display for footer / form. */
  oneLine: 'Av. Corrientes 1464, Piso 17, Of. 1703, Edificio Lex Tower, CABA',
  /** Shorter form for compact UI. */
  short: 'Av. Corrientes 1464, Piso 17, Of. 1703, CABA',
} as const

export const PHONE = {
  /** Display format, with spaces and dashes. */
  display: '+54 11 4371-4927',
  /** International format for tel: links (no spaces, no dashes). */
  tel: '+541143714927',
} as const

export const EMAIL = {
  display: 'froimoviciabogados@gmail.com',
  mailto: 'mailto:froimoviciabogados@gmail.com',
} as const

/**
 * WhatsApp destination. Default points to Dr. Jorge Daniel Froimovici
 * (founder, per AGENTS.md). Change here to redirect to a different
 * abogado or to a WhatsApp Business shared inbox.
 */
export const WHATSAPP = {
  /** International format without '+' or spaces, as required by wa.me. */
  number: '5491150073233',
  /** Pre-loaded message sent when the floating button is clicked. */
  prefilledMessage:
    'Hola, vi la página y quiero hacer una consulta sobre...',
  /** Pre-built wa.me URL with the prefilled message encoded. */
  get url() {
    return `https://wa.me/${this.number}?text=${encodeURIComponent(this.prefilledMessage)}`
  },
} as const

export const SITE_URL = 'https://www.froimoviciabogados.com.ar'
