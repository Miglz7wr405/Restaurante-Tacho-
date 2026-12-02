import { mosaic } from '@/content/home'
import { formatPrice } from '@/content/restaurant'
import type { MenuItem, Photo } from '@/content/types'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { Visual } from '../ui/Visual'

function PhotoTile({ photo, alt, className = '' }: { photo: Photo; alt: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <Visual visual={{ art: 'grill', photo, alt }} sizes="(min-width: 1024px) 20vw, 50vw" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110" />
      <div className="absolute inset-0 bg-ink-950/10 transition-colors group-hover:bg-transparent" aria-hidden="true" />
    </div>
  )
}

function TextTile({ item }: { item: MenuItem }) {
  return (
    <div className="flex h-full flex-col justify-center bg-ink-900 p-4 text-center sm:p-6 xl:p-8">
      <h3 className="font-display text-base font-semibold uppercase tracking-wide text-cream-50 sm:text-xl xl:text-2xl">{item.name}</h3>
      <span className="mx-auto my-3 h-px w-10 bg-gold-500" aria-hidden="true" />
      {item.description && <p className="line-clamp-4 text-xs leading-relaxed text-cream-100/70 sm:text-sm">{item.description}</p>}
      {item.price !== undefined && <p className="mt-3 font-display text-lg text-gold-400">{formatPrice(item.price)}</p>}
    </div>
  )
}

/** Large captioned dish beside a checkerboard of text tiles and photos (like the reference's food mosaic). */
export function DishMosaic() {
  const { feature, tiles } = mosaic
  return (
    <section id="destaques" aria-label="Pratos em destaque" className="bg-ink-950">
      <RevealGroup className="grid gap-1 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
        <Reveal className="group relative min-h-[26rem] overflow-hidden md:row-span-2 lg:min-h-[34rem]">
          <Visual
            visual={{ art: 'grill', photo: feature.photo, alt: feature.item.visual?.alt ?? feature.item.name }}
            sizes="(min-width: 1024px) 32vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
            <p className="font-script text-3xl text-gold-400">Sugestão da casa</p>
            <h3 className="font-display text-3xl font-semibold uppercase text-cream-50">{feature.item.name}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-cream-100/80">{feature.item.description}</p>
          </div>
        </Reveal>
        {tiles.map((t, i) => {
          const textFirst = i % 2 === 0
          const text = <TextTile item={t.item} />
          const photo = <PhotoTile photo={t.photo} alt={t.item.visual?.alt ?? t.item.name} className="aspect-square md:aspect-auto" />
          return (
            <Reveal key={t.item.id} className="grid grid-cols-2 gap-1 md:grid-cols-1 md:grid-rows-2 lg:min-h-[34rem]">
              {textFirst ? text : photo}
              {textFirst ? photo : text}
            </Reveal>
          )
        })}
      </RevealGroup>
    </section>
  )
}
