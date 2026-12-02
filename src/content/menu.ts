import { photos } from './photos'
import type { ArtKind, MenuItem, MenuSection, Photo, Visual } from './types'

// Built from the no Tacho Instagram (@no_tacho) and press posts.
// Prices: only those published by the restaurant or seen in 2026 posts; the rest show "Consultar" (see README).

const it = (id: string, name: string, price: number | undefined, description?: string, visual?: Visual): MenuItem => ({
  id,
  name,
  price,
  description,
  visual,
})

const photo = (p: Photo, art: ArtKind, alt: string): Visual => ({
  art,
  photo: p,
  alt,
})

const entradas: MenuItem[] = [
  it(
    'croquetes-fumeiro',
    'Croquetes de Fumeiro do Barroso',
    8,
    'Há quem diga que são os melhores croquetes que já provou. Com maionese de cebolinho.',
    photo(photos.croquetes, 'grill', 'Croquetes de fumeiro do Barroso com maionese'),
  ),
  it(
    'tartaro-carapau',
    'Tártaro de Carapau, Manga e Alecrim',
    10.5,
    'Carapau fresco cortado à faca, manga e alecrim.',
    photo(photos.tartaro, 'seafood', 'Tártaro de carapau com manga'),
  ),
  it('salada-polvo', 'Salada de Polvo', 10.5),
  it('salada-bacalhau', 'Salada de Bacalhau', 11),
  it('camarao-salteado', 'Camarão Salteado', undefined, 'Para partilhar ao centro da mesa.'),
  it(
    'salada-casa',
    'Salada da Casa',
    undefined,
    'Folhas frescas, rabanete, tomate cereja, maçã e cebola roxa. O contraste perfeito para uma refeição mais leve.',
    photo(photos.salada, 'grill', 'Salada fresca com rabanete, tomate cereja e maçã'),
  ),
]

const sopas: MenuItem[] = [
  it(
    'caldo-verde',
    'Caldo Verde',
    undefined,
    'Há lá coisa mais portuguesa? Couve galega, batata e azeite, com rodelas de chouriço.',
    photo(photos.caldoVerde, 'grill', 'Caldo verde com chouriço e um copo de vinho tinto'),
  ),
  it(
    'sopa-dia',
    'Sopa do Dia',
    undefined,
    'Feita todos os dias, com legumes da época.',
    photo(photos.sopa, 'grill', 'Sopa de legumes cremosa servida em prato fundo'),
  ),
]

const charcutaria: MenuItem[] = [
  it(
    'tabua-charcutaria',
    'Tábua de Charcutaria',
    undefined,
    'A melhor charcutaria portuguesa e ibérica, com queijos, fruta e compota.',
    photo(photos.tabua, 'grill', 'Tábua de charcutaria e queijos com flores comestíveis'),
  ),
  it(
    'presunto',
    'Presunto',
    undefined,
    'Produto que se embeleza a si mesmo: não precisa de pairing nem de decoração.',
    photo(photos.presunto, 'grill', 'Presunto fatiado numa tábua branca'),
  ),
  it(
    'cecina',
    'Cecina',
    undefined,
    'Carne de vaca curada em lâminas finas, com queijo ralado e raspa de laranja.',
    photo(photos.cecina, 'grill', 'Cecina em lâminas com queijo ralado e raspa de laranja'),
  ),
]

const carnes: MenuItem[] = [
  it(
    'chanfana',
    'Chanfana à Bairrada',
    undefined,
    'Cabra assada lentamente em vinho tinto, no tacho de barro. A chanfana faz parte da identidade gastronómica da região de Coimbra, e já tem uma legião de seguidores.',
    photo(photos.chanfana, 'grill', 'Chanfana servida com batata cozida e grelos'),
  ),
  it(
    'rabo-boi',
    'Rabo de Boi',
    undefined,
    'Estufado lentamente e regado com o molho à mesa, com legumes assados.',
    photo(photos.raboBoi, 'grill', 'Rabo de boi a ser regado com o molho, com legumes assados'),
  ),
  it(
    'lombinho-duroc',
    'Lombinho de Porco Duroc',
    undefined,
    'Diretamente da Sertã, com batata-doce, cogumelos e espargos.',
    photo(photos.lombinho, 'grill', 'Lombinho de porco Duroc com batata-doce e cogumelos'),
  ),
  it(
    'alcatra-novilho',
    'Alcatra de Novilho Black Angus',
    23.5,
    'Com legumes e batata salteada.',
    photo(photos.novilho, 'grill', 'Alcatra de novilho grelhada e fatiada'),
  ),
  it('perdiz', 'Receita Antiga de Perdiz', 11, 'Uma receita antiga, como se fazia em casa.'),
]

const peixe: MenuItem[] = [
  it(
    'filete-sardinha',
    'Filete de Sardinha com Arroz de Amêijoa',
    19,
    'Outrora um prato de verão, cristalizou na carta do no Tacho.',
    photo(photos.sardinha, 'seafood', 'Filetes de sardinha panados com arroz de amêijoa'),
  ),
  it(
    'arroz-caldoso-bacalhau',
    'Arroz Caldoso de Bacalhau',
    undefined,
    'Servido no tacho, com ovo escalfado.',
    photo(photos.arrozCaldoso, 'seafood', 'Arroz caldoso de bacalhau com ovo escalfado, no tacho'),
  ),
  it(
    'bacalhau-tradicao',
    'Bacalhau da Casa',
    undefined,
    'Lombo de bacalhau com cebola crocante, grelos e pão torrado. Sabores de tradição.',
    photo(photos.bacalhau, 'seafood', 'Lombo de bacalhau com cebola crocante e grelos'),
  ),
]

const tachos: MenuItem[] = [
  it(
    'cozido',
    'Cozido à Portuguesa',
    undefined,
    'Nos fins de semana do Cozido, sábado e domingo: carnes, enchidos, couve, cenoura e batata. Siga o Instagram para as datas.',
    photo(photos.cozido, 'grill', 'Prato de cozido à portuguesa com enchidos, couve, cenoura e batata'),
  ),
  it(
    'arroz-fumeiro',
    'Arroz de Fumeiro no Tacho',
    undefined,
    'Arroz de forno no tacho de barro, com chouriço, morcela e entremeada.',
    photo(photos.arrozFumeiro, 'grill', 'Arroz no tacho de barro com chouriço, morcela e entremeada'),
  ),
  it(
    'tacho-barro',
    'Tacho de Barro à Moda Antiga',
    undefined,
    'Há pratos que trazem consigo a memória da cozinha portuguesa: carnes e enchidos no forno, em barro.',
    photo(photos.tachoBarro, 'grill', 'Assado no tacho de barro com enchidos e um copo de vinho tinto'),
  ),
]

const sobremesas: MenuItem[] = [
  it('pudim-gemas', 'Pudim de Gemas', 6.5, 'Com vinho do Porto e queijo.'),
  it('sobremesa-dia', 'Sobremesa do Dia', undefined, 'Pergunte pelas sobremesas caseiras do dia.'),
]

const vinhos: MenuItem[] = [
  it('ramalhosa', 'Ramalhosa Field Blend', undefined, 'Tinto · Dão'),
  it('quinta-ribeirinho', 'Quinta do Ribeirinho', undefined, 'Tinto · Bairrada'),
  it('vinho-casa', 'Vinho da Casa', undefined, 'Tinto ou branco, a copo ou garrafa.'),
  it('sugestao-vinho', 'Sugestão do Chef', undefined, 'Peça o vinho certo para o seu prato: se há pairing perfeito, é este.'),
]

export const menuSections: MenuSection[] = [
  {
    id: 'entradas',
    label: 'Entradas & Petiscos',
    intro: 'Para começar, ao centro da mesa.',
    cover: photo(photos.croquetesSaladaCapa, 'grill', 'Croquetes de fumeiro e salada fresca'),
    items: entradas,
  },
  { id: 'sopas', label: 'Sopas', items: sopas },
  {
    id: 'charcutaria',
    label: 'Charcutaria',
    intro: 'A melhor charcutaria portuguesa e ibérica passa sempre pela mesa do no Tacho.',
    cover: photo(photos.tabuaCapa, 'grill', 'Tábua de charcutaria com presunto e queijos'),
    items: charcutaria,
  },
  {
    id: 'carnes',
    label: 'Carnes',
    intro: 'Cozinha de tacho e de brasa, sem pressa.',
    cover: photo(photos.chanfanaCapa, 'grill', 'Chanfana servida à mesa'),
    items: carnes,
  },
  { id: 'peixe', label: 'Peixe & Bacalhau', items: peixe },
  {
    id: 'tachos',
    label: 'Tachos & Arrozes',
    intro: 'O que dá nome à casa: pratos de tacho e de barro, como antigamente.',
    cover: photo(photos.barroMemoriaCapa, 'grill', 'Tacho de barro com carnes e enchidos'),
    items: tachos,
  },
  { id: 'sobremesas', label: 'Sobremesas', items: sobremesas },
  {
    id: 'vinhos',
    label: 'Vinhos',
    intro: 'Vinhos portugueses escolhidos para a nossa cozinha.',
    items: vinhos,
  },
]

export const priceNote = 'Preços em euros (€), IVA incluído. Os pratos sem preço variam conforme o mercado: pergunte na sala.'

export const barNote = 'Vinhos portugueses do Dão, da Bairrada e de todo o país. Peça a sugestão para o seu prato.'

export const menuItemCount = menuSections.reduce((n, s) => n + s.items.length, 0)

export function findItem(id: string): MenuItem {
  for (const section of menuSections) {
    const item = section.items.find((i) => i.id === id)
    if (item) return item
  }
  throw new Error(`Menu item not found: ${id}`)
}

export function findSection(id: string): MenuSection {
  const section = menuSections.find((s) => s.id === id)
  if (!section) throw new Error(`Menu section not found: ${id}`)
  return section
}
