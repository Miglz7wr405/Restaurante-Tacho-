import type { DaySchedule, SocialLink } from './types'

// Number listed for reservations on Coimbra guides; confirm with the restaurant (see README).
const phoneDigits = '351911925961'

export const restaurant = {
  name: 'no Tacho',
  legalName: 'no Tacho · Cozinha Portuguesa',
  tagline: 'Cozinha portuguesa',
  description:
    'Restaurante de cozinha portuguesa na Baixa de Coimbra, na Rua da Moeda. Chanfana, cozido à portuguesa, bacalhau, arrozes de tacho, charcutaria portuguesa e ibérica e uma carta de vinhos portugueses.',
  // TODO: replace with the final production domain before deploying (used in canonical, OG, sitemap).
  siteUrl: 'https://notacho.pt',
  locale: 'pt_PT',
  currency: 'EUR',
  founded: 2018,
  address: {
    street: 'Rua da Moeda, 20',
    postalCode: '3000-282',
    city: 'Coimbra',
    region: 'Coimbra',
    country: 'Portugal',
    countryCode: 'PT',
  },
  // Reservations and WhatsApp go to this number.
  phone: {
    label: 'Reservas',
    display: '+351 911 925 961',
    href: `tel:+${phoneDigits}`,
    whatsapp: `https://wa.me/${phoneDigits}`,
  },
  instagram: 'https://www.instagram.com/no_tacho/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=no%20Tacho%2C%20Rua%20da%20Moeda%2020%2C%20Coimbra',
  highlight: 'Desde 2018 na Baixa de Coimbra',
  slogan: 'Sabores de tradição, no Tacho',
  // From Coimbra restaurant guides; Sunday lunch is when the weekend Cozido is served. Confirm with the restaurant.
  hours: [
    {
      days: 'Terça a sábado',
      schemaDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '12:30',
      closes: '15:00',
    },
    {
      days: 'Terça a sábado (jantar)',
      schemaDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '19:00',
      closes: '22:00',
    },
  ] as DaySchedule[],
  hoursSummary: 'Ter–Sáb · 12:30–15:00 e 19:00–22:00',
}

export const phones = [restaurant.phone]

// Empty hrefs are not rendered.
export const socials: SocialLink[] = [
  { label: 'Instagram', href: restaurant.instagram, icon: 'instagram' },
  { label: 'WhatsApp', href: restaurant.phone.whatsapp, icon: 'whatsapp' },
  { label: 'Google Maps', href: restaurant.mapsUrl, icon: 'maps' },
  { label: 'Ligar', href: restaurant.phone.href, icon: 'phone' },
  { label: 'Facebook', href: '', icon: 'facebook' },
]

// Absolute so they work from both pages; on "/" they stay same-document scrolls.
export const navLinks = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Menu', href: '/menu/' },
  { label: 'Destaques', href: '/#destaques' },
  { label: 'A Casa', href: '/#equipa' },
  { label: 'Vídeos', href: '/#videos' },
  { label: 'Novidades', href: '/#novidades' },
  { label: 'Contactos', href: '#contactos' },
] as const

export const MENU_URL = '/menu/'
export const RESERVE_URL = '/#reservas'

/** Euro, Portuguese style: "10,50 €", "8 €". */
export function formatPrice(value: number): string {
  const fixed = Number.isInteger(value) ? String(value) : value.toFixed(2).replace('.', ',')
  return `${fixed} €`
}

/** Items without a confirmed price are shown as "Consultar". */
export function formatItemPrice(value: number | undefined): string {
  return value === undefined ? 'Consultar' : formatPrice(value)
}
