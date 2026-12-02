import { findItem } from './menu'
import { photos } from './photos'
import type { MenuItem, NewsPost, Photo } from './types'

/** Hero over the promo video (made from the photos of the restaurant's own videos). */
export const hero = {
  eyebrow: 'Cozinha portuguesa · Coimbra · desde 2018',
  title: ['Sabores de tradição', 'no Tacho'] as [string, string],
  text: 'Chanfana, cozido, bacalhau e arrozes de tacho, feitos sem pressa, na Rua da Moeda, na Baixa de Coimbra.',
  video: {
    desktop: { src: '/videos/hero-desktop.mp4', poster: '/videos/hero-desktop-poster.jpg' },
    mobile: { src: '/videos/hero-mobile.mp4', poster: '/videos/hero-mobile-poster.jpg' },
  },
}

/** Mosaic: one large dish with a caption, then a checkerboard of text tiles and photos. */
export const mosaic = {
  feature: { item: findItem('chanfana'), photo: photos.chanfanaServir },
  tiles: [
    { item: findItem('filete-sardinha'), photo: photos.sardinha },
    { item: findItem('lombinho-duroc'), photo: photos.lombinho },
    { item: findItem('arroz-caldoso-bacalhau'), photo: photos.arrozCaldosoTacho },
  ],
}

/** "A nossa carta": two columns around a tall photo. */
export const showcase: { left: MenuItem[]; right: MenuItem[]; photo: Photo; alt: string } = {
  left: ['croquetes-fumeiro', 'tartaro-carapau', 'caldo-verde', 'presunto', 'cecina'].map(findItem),
  right: ['rabo-boi', 'alcatra-novilho', 'bacalhau-tradicao', 'arroz-fumeiro', 'tacho-barro'].map(findItem),
  photo: photos.saladaPreparo,
  alt: 'Mãos a temperar uma salada na cozinha do no Tacho',
}

/** Words that scroll across the band under the menu. */
export const marqueeWords = ['Chanfana', 'Cozido à Portuguesa', 'Bacalhau', 'Caldo Verde', 'Arroz de Tacho', 'Charcutaria', 'Vinhos do Dão', 'Bairrada']

export const services: { icon: 'whatsapp' | 'pin' | 'clock' | 'calendar'; title: string; text: string }[] = [
  { icon: 'whatsapp', title: 'Reservas fáceis', text: 'Peça a sua mesa por WhatsApp ou telefone; confirmamos de seguida.' },
  { icon: 'pin', title: 'Baixa de Coimbra', text: 'Rua da Moeda, 20, no coração da Baixa de Coimbra.' },
  { icon: 'clock', title: 'Almoço e jantar', text: 'De terça a sábado, ao almoço e ao jantar.' },
  { icon: 'calendar', title: 'Fins de semana temáticos', text: 'Cozido à Portuguesa, Semana do Bacalhau e outras datas no Instagram.' },
]

/** Split band with the round photo (the reference's "delivery" block). */
export const cozido = {
  kicker: 'Sábado e domingo',
  title: 'Fim de semana do Cozido',
  text: 'Há clássicos que merecem voltar ao prato. Em fins de semana assinalados, o no Tacho serve Cozido à Portuguesa: carnes, enchidos, couve, cenoura e batata. As datas saem no Instagram, reserve com antecedência.',
  photo: photos.cozido,
}

/** Photo gallery strip. */
export const gallery: { photo: Photo; alt: string; label: string }[] = [
  { photo: photos.tabua, alt: 'Tábua de charcutaria e queijos', label: 'Tábua de charcutaria' },
  { photo: photos.polvo, alt: 'Prato com puré de abóbora e legumes assados', label: 'Da nossa cozinha' },
  { photo: photos.novilho, alt: 'Alcatra de novilho fatiada', label: 'Alcatra de novilho' },
  { photo: photos.arrozFlores, alt: 'Arroz com flores comestíveis', label: 'Arroz da estação' },
  { photo: photos.bochecha, alt: 'Carne estufada sobre puré', label: 'Estufados' },
  { photo: photos.croquetesSalada, alt: 'Croquetes de fumeiro e salada', label: 'Petiscos' },
]

/** Instagram strip above the footer. */
export const instagramStrip: { photo: Photo; alt: string }[] = [
  { photo: photos.cecinaVinho, alt: 'Cecina e vinho tinto' },
  { photo: photos.caldoVerde, alt: 'Caldo verde' },
  { photo: photos.tachoBarro, alt: 'Tacho de barro com enchidos' },
  { photo: photos.peixeVinho, alt: 'Peixe com legumes e vinho branco' },
  { photo: photos.azeite, alt: 'Azeite e vinagre portugueses' },
  { photo: photos.sopa, alt: 'Sopa do dia' },
]

// Editable news entries (ISO dates), from the Instagram posts.
export const news: NewsPost[] = [
  {
    id: 'cozido-novembro',
    date: '2026-11-20',
    title: 'Fim de semana do Cozido',
    excerpt: 'Há clássicos que merecem voltar ao prato: Cozido à Portuguesa a 21 e 22 de novembro, sábado e domingo.',
    visual: { art: 'grill', photo: photos.cozido, alt: 'Cozido à portuguesa' },
  },
  {
    id: 'semana-bacalhau',
    date: '2026-11-05',
    title: 'Semana do Bacalhau',
    excerpt: 'De 5 a 15 de novembro, o bacalhau esteve em destaque na carta do no Tacho.',
    visual: { art: 'seafood', photo: photos.bacalhau, alt: 'Lombo de bacalhau com cebola crocante' },
  },
  {
    id: 'oito-anos',
    date: '2026-01-06',
    title: '8 anos de no Tacho',
    excerpt: 'Mais um ano de história: a 6 de janeiro celebrámos o nosso 8.º aniversário. Obrigado a quem se senta à nossa mesa.',
    visual: { art: 'grill', photo: photos.salaJanela, alt: 'A sala do no Tacho junto à janela' },
  },
]

/** Videos + the one published review (no invented testimonials). */
export const review = {
  quote: 'Começou no Tacho e acabou no estômago!',
  author: '@prato.aprato',
  detail: 'Camarão salteado, croquetes de fumeiro do Barroso, filetes de sardinha com arroz e alcatra de novilho Black Angus.',
}

export const videos = [
  {
    id: 'reel',
    title: 'Sabores do no Tacho',
    src: '/videos/no-tacho-reel.mp4',
    poster: '/videos/no-tacho-reel-poster.jpg',
    width: 720,
    height: 900,
    ambient: true,
    credit: undefined as string | undefined,
  },
  {
    id: 'prato-aprato',
    title: 'A visita do @prato.aprato',
    src: '/videos/prato-aprato.mp4',
    poster: '/videos/prato-aprato-poster.jpg',
    width: 540,
    height: 960,
    ambient: false,
    credit: 'Vídeo: @prato.aprato',
  },
]
