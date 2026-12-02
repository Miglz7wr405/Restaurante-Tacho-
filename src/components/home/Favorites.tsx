import { favorites } from '@/content/home'
import { formatPrice } from '@/content/restaurant'
import { ButtonLink } from '../ui/Button'
import { ImageReveal } from '../ui/ImageReveal'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Visual } from '../ui/Visual'

/** Cream section with tall photo cards (swipeable row on phones, 4-up grid on desktop). */
export function Favorites() {
  return (
    <section id="destaques" aria-labelledby="destaques-title" className="sheet section-pad bg-cream-100">
      <div className="container-site">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="destaques-title"
            align="left"
            script="Os favoritos da casa"
            title="Pratos que já têm *seguidores*"
            text="Receitas de tacho e de forno, feitas sem pressa, com produto português."
          />
          <ButtonLink href="/menu/" variant="light" arrow className="shrink-0">
            Ver o menu completo
          </ButtonLink>
        </div>

        <RevealGroup
          as="ul"
          className="-mx-gutter mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-gutter pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {favorites.map(({ item, photo }, i) => (
            <Reveal as="li" key={item.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <a href="/menu/" className="group relative block aspect-[3/4] overflow-hidden rounded-card bg-ink-900 shadow-card">
                <ImageReveal className="absolute inset-0" delay={i * 0.12}>
                  <Visual
                    visual={{ art: 'grill', photo, alt: item.visual?.alt ?? item.name }}
                    sizes="(min-width: 1024px) 22vw, 78vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                </ImageReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/25 to-transparent" aria-hidden="true" />
                {item.price !== undefined && (
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink-950 backdrop-blur">
                    {formatPrice(item.price)}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-[1.65rem] leading-tight text-white">{item.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
