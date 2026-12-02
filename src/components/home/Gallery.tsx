import { gallery } from '@/content/home'
import { ImageReveal } from '../ui/ImageReveal'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Visual } from '../ui/Visual'

// Bento layout: the first photo is large, the rest fill around it.
const SPANS = ['col-span-2 row-span-2', '', '', '', '']

export function Gallery() {
  return (
    <section aria-labelledby="galeria-title" className="section-pad bg-cream-100">
      <div className="container-site">
        <SectionHeading id="galeria-title" script="Da nossa cozinha" title="Feito para *partilhar*" />
        <RevealGroup as="ul" className="mt-12 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
          {gallery.slice(0, 5).map((g, i) => (
            <Reveal as="li" key={g.label} className={`group relative overflow-hidden rounded-2xl bg-ink-900 ${SPANS[i] ?? ''}`}>
              <ImageReveal className="absolute inset-0" delay={i * 0.08}>
                <Visual visual={{ art: 'grill', photo: g.photo, alt: g.alt }} sizes="(min-width: 768px) 25vw, 50vw" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105" />
              </ImageReveal>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" aria-hidden="true" />
              <p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-950 backdrop-blur md:bottom-4 md:left-4">{g.label}</p>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
