import { findItem } from './menu'
import { photos } from './photos'
import type { CategoryLink, HeroSlide, MenuItem, NewsPost, Promo, TeamMember } from './types'

export const heroSlides: HeroSlide[] = [
  {
    id: 'chanfana',
    kicker: 'A identidade de Coimbra',
    title: ['Chanfana', 'no Tacho'],
    script: 'Tradição',
    subtitle: 'Cabra assada lentamente em vinho tinto, no tacho de barro. O prato que já tem uma legião de seguidores.',
    badge: { top: 'Desde', bottom: '2018' },
    visual: {
      art: 'grill',
      photo: photos.chanfanaTacho,
      alt: 'Chanfana servida do tacho de barro com grelos',
    },
    decorations: ['basil', 'pepper', 'olive', 'chili'],
  },
  {
    id: 'cozido',
    kicker: 'Fim de semana do Cozido',
    title: ['Cozido', 'à Portuguesa'],
    script: 'Cozido',
    subtitle: 'Carnes, enchidos, couve, cenoura e batata. Há clássicos que merecem voltar ao prato, sábado e domingo.',
    badge: { top: 'Sáb', bottom: '& Dom' },
    visual: {
      art: 'grill',
      photo: photos.cozido,
      alt: 'Prato de cozido à portuguesa',
    },
    decorations: ['basil', 'pepper', 'tomato', 'olive'],
  },
  {
    id: 'bacalhau',
    kicker: 'Peixe & Bacalhau',
    title: ['Arroz Caldoso', 'de Bacalhau'],
    script: 'No tacho',
    subtitle: 'Servido no tacho, com ovo escalfado. E ainda o filete de sardinha com arroz de amêijoa.',
    badge: { top: 'Ovo', bottom: 'escalfado' },
    visual: {
      art: 'seafood',
      photo: photos.arrozCaldosoTacho,
      alt: 'Arroz caldoso servido do tacho com uma concha',
    },
    decorations: ['basil', 'chili', 'olive', 'pepper'],
  },
  {
    id: 'charcutaria',
    kicker: 'Portuguesa e ibérica',
    title: ['Charcutaria', '& Vinhos'],
    script: 'Petiscos',
    subtitle: 'Presunto, cecina, enchidos e queijos, com vinhos do Dão e da Bairrada. Ao centro da mesa.',
    badge: { top: 'Dão', bottom: 'Bairrada' },
    visual: {
      art: 'grill',
      photo: photos.cecinaVinho,
      alt: 'Cecina com queijo e um copo de vinho tinto',
    },
    decorations: ['olive', 'cheese', 'basil', 'pepper'],
  },
]

export const categoryLinks: CategoryLink[] = [
  { id: 'entradas', label: 'Petiscos', art: 'grill', photo: photos.croquetes, section: 'entradas' },
  { id: 'charcutaria', label: 'Charcutaria', art: 'grill', photo: photos.tabua, section: 'charcutaria' },
  { id: 'carnes', label: 'Carnes', art: 'grill', photo: photos.chanfana, section: 'carnes' },
  { id: 'peixe', label: 'Peixe', art: 'seafood', photo: photos.sardinha, section: 'peixe' },
  { id: 'tachos', label: 'Tachos', art: 'grill', photo: photos.arrozFumeiro, section: 'tachos' },
  { id: 'sopas', label: 'Sopas', art: 'grill', photo: photos.caldoVerde, section: 'sopas' },
]

export const dishOfMonth: {
  kicker: string
  item: MenuItem
  text: string
  points: string[]
} = {
  kicker: 'Sugestão da casa',
  item: findItem('chanfana'),
  text: 'A chanfana faz parte da identidade gastronómica da região de Coimbra. No no Tacho, é feita como manda a tradição: cabra, vinho tinto e muitas horas no forno, servida no barro.',
  points: ['Tacho de barro, forno lento', 'Com batata e grelos', 'O vinho tinto certo para acompanhar'],
}

export const featuredIds = ['chanfana', 'filete-sardinha', 'croquetes-fumeiro', 'lombinho-duroc', 'arroz-caldoso-bacalhau'] as const
export const featured: MenuItem[] = featuredIds.map(findItem)

// Home page "Os mais pedidos" tabs: a short pick per category; the full list lives on /menu/.
export const popularTabs: { id: string; label: string; items: MenuItem[] }[] = [
  {
    id: 'pratos',
    label: 'Pratos',
    items: ['chanfana', 'rabo-boi', 'lombinho-duroc', 'alcatra-novilho', 'filete-sardinha', 'arroz-caldoso-bacalhau'],
  },
  {
    id: 'petiscos',
    label: 'Petiscos',
    items: ['croquetes-fumeiro', 'tartaro-carapau', 'tabua-charcutaria', 'presunto', 'cecina', 'salada-casa'],
  },
  {
    id: 'tachos',
    label: 'Tachos & Sopas',
    items: ['cozido', 'arroz-fumeiro', 'tacho-barro', 'caldo-verde', 'sopa-dia', 'bacalhau-tradicao'],
  },
  {
    id: 'vinhos',
    label: 'Vinhos & Doces',
    items: ['ramalhosa', 'quinta-ribeirinho', 'vinho-casa', 'sugestao-vinho', 'pudim-gemas', 'sobremesa-dia'],
  },
].map((tab) => ({ ...tab, items: tab.items.map(findItem) }))

export const promos: Promo[] = [
  {
    id: 'cozido',
    kicker: 'Sábado e domingo',
    title: 'Fim de semana do Cozido',
    text: 'Os fins de semana do Cozido à Portuguesa são anunciados no Instagram. Reserve a sua mesa.',
    cta: 'Reservar',
    href: '/#reservas',
    visual: {
      art: 'grill',
      photo: photos.cozido,
      alt: 'Cozido à portuguesa',
    },
    tone: 'ember',
  },
  {
    id: 'charcutaria',
    kicker: 'Para partilhar',
    title: 'Charcutaria & Vinhos',
    text: 'Presunto, cecina e a tábua da casa, com vinhos do Dão e da Bairrada.',
    cta: 'Ver charcutaria',
    href: '/menu/#charcutaria',
    visual: {
      art: 'grill',
      photo: photos.presunto,
      alt: 'Presunto fatiado',
    },
    tone: 'ink',
  },
]

/** Gold band on the home page: the weekend Cozido. */
export const takeaway = {
  kicker: 'Fim de semana',
  title: ['Fim de semana', 'do Cozido'],
  text: 'Há clássicos que merecem voltar ao prato. Em fins de semana assinalados, sábado e domingo, o no Tacho serve Cozido à Portuguesa. As datas saem no Instagram: reserve com antecedência.',
  features: ['Sábado e domingo', 'Carnes e enchidos', 'Reserva aconselhada'],
}

export const team: TeamMember[] = [
  {
    id: 'bruno',
    name: 'Bruno',
    role: 'Fundador',
    bio: 'Abriu o no Tacho em 2018, na Rua da Moeda, para servir cozinha portuguesa de tacho como se faz em casa.',
    visual: { art: 'grill', photo: photos.salaJanela, alt: 'A sala do no Tacho junto à janela' },
    socials: [],
  },
  {
    id: 'cozinha',
    name: 'Cozinha',
    role: 'Tacho & brasa',
    bio: 'Antes de chegar à mesa, cada prato passa por várias mãos e por muitos pequenos gestos.',
    visual: { art: 'grill', photo: photos.saladaPreparo, alt: 'Salada a ser temperada na cozinha' },
    socials: [],
  },
  {
    id: 'produto',
    name: 'Produto',
    role: 'Portugalidade',
    bio: 'Um bom azeite, um vinagre de qualidade e o respeito pelo sabor original dos ingredientes.',
    visual: { art: 'grill', photo: photos.azeite, alt: 'Garrafas de azeite e vinagre portugueses na mesa' },
    socials: [],
  },
  {
    id: 'sala',
    name: 'Sala',
    role: 'Serviço',
    bio: 'O pão à mesa, um bom azeite e a conversa que se prolonga, na Baixa de Coimbra.',
    visual: { art: 'grill', photo: photos.sala, alt: 'Sala do restaurante com mesas de madeira' },
    socials: [],
  },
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
    visual: { art: 'grill', photo: photos.salaCapa, alt: 'A sala do no Tacho' },
  },
]

/** Videos section on the home page. */
export const videos = [
  {
    id: 'reel',
    title: 'Sabores do no Tacho',
    text: 'Da sala aos pratos de tacho: um passeio pela nossa cozinha.',
    src: '/videos/no-tacho-reel.mp4',
    poster: '/videos/no-tacho-reel-poster.jpg',
    width: 720,
    height: 900,
    ambient: true,
    credit: undefined as string | undefined,
  },
  {
    id: 'prato-aprato',
    title: 'Dizem de nós',
    text: '“Começou no Tacho e acabou no estômago!” A visita do @prato.aprato: camarão salteado, croquetes de fumeiro do Barroso, filetes de sardinha com arroz e alcatra de novilho Black Angus.',
    src: '/videos/prato-aprato.mp4',
    poster: '/videos/prato-aprato-poster.jpg',
    width: 540,
    height: 960,
    ambient: false,
    credit: 'Vídeo: @prato.aprato',
  },
]
