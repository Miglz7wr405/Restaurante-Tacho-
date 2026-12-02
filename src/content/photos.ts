import type { Photo } from './types'

// Photos from the no Tacho Instagram (@no_tacho), cropped without the app UI or watermark
// (see scripts/crop_sources.py and scripts/build_media.py). Square, served at 512/1024 px in WebP + JPG.
const dish = (name: string): Photo => ({
  webp: `/images/dishes/${name}-1024.webp`,
  jpg: `/images/dishes/${name}-1024.jpg`,
  webpSet: `/images/dishes/${name}-512.webp 512w, /images/dishes/${name}-1024.webp 1024w`,
  jpgSet: `/images/dishes/${name}-512.jpg 512w, /images/dishes/${name}-1024.jpg 1024w`,
  width: 1024,
  height: 1024,
})

// Wide (16:9) photo for section covers, served at 800/1440 px.
const wide = (name: string): Photo => ({
  webp: `/images/dishes/${name}-capa-1440.webp`,
  jpg: `/images/dishes/${name}-capa-1440.jpg`,
  webpSet: `/images/dishes/${name}-capa-800.webp 800w, /images/dishes/${name}-capa-1440.webp 1440w`,
  jpgSet: `/images/dishes/${name}-capa-800.jpg 800w, /images/dishes/${name}-capa-1440.jpg 1440w`,
  width: 1440,
  height: 810,
})

export const photos = {
  // A casa
  sala: dish('sala'),
  salaJanela: dish('sala-janela'),
  salaCapa: wide('sala'),
  portugalidade: dish('portugalidade'),
  portugalidadeCapa: wide('portugalidade'),
  azeite: dish('azeite'),
  azeiteCapa: wide('azeite'),
  saladaPreparo: dish('salada-preparo'),
  // Entradas & petiscos
  croquetes: dish('croquetes'),
  croquetesSalada: dish('croquetes-salada'),
  croquetesSaladaCapa: wide('croquetes-salada'),
  tartaro: dish('tartaro'),
  cecina: dish('cecina'),
  cecinaVinho: dish('cecina-vinho'),
  cecinaCapa: wide('cecina'),
  presunto: dish('presunto'),
  presuntoCapa: wide('presunto'),
  tabua: dish('tabua'),
  tabuaCapa: wide('tabua'),
  entradaMesa: dish('entrada-mesa'),
  caldoVerde: dish('caldo-verde'),
  sopa: dish('sopa'),
  salada: dish('salada'),
  // Pratos
  chanfana: dish('chanfana'),
  chanfanaCapa: wide('chanfana'),
  chanfanaServir: dish('chanfana-servir'),
  chanfanaTacho: dish('chanfana-tacho'),
  cozido: dish('cozido'),
  raboBoi: dish('rabo-boi'),
  lombinho: dish('lombinho'),
  bochecha: dish('bochecha'),
  novilho: dish('novilho'),
  novilhoCapa: wide('novilho'),
  brasa: dish('brasa'),
  brasaCapa: wide('brasa'),
  polvo: dish('polvo'),
  // Peixe & bacalhau
  sardinha: dish('sardinha'),
  bacalhau: dish('bacalhau'),
  arrozCaldoso: dish('arroz-caldoso'),
  arrozCaldosoTacho: dish('arroz-caldoso-tacho'),
  peixeVinho: dish('peixe-vinho'),
  // Arrozes & tachos de barro
  arrozFumeiro: dish('arroz-fumeiro'),
  arrozFumeiroCapa: wide('arroz-fumeiro'),
  arrozFlores: dish('arroz-flores'),
  tachoBarro: dish('tacho-barro'),
  barroMemoria: dish('barro-memoria'),
  barroMemoriaCapa: wide('barro-memoria'),
}
