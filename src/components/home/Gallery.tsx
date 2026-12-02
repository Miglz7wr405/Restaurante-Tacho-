import { gallery } from '@/content/home'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { Visual } from '../ui/Visual'

/** Edge-to-edge photo grid with a label that slides up on hover. */
export function Gallery() {
  return (
    <section aria-label="Galeria" className="bg-ink-950">
      <RevealGroup as="ul" className="grid grid-cols-2 gap-1 md:grid-cols-3">
        {gallery.map((g) => (
          <Reveal as="li" key={g.label} className="group relative aspect-[4/3] overflow-hidden">
            <Visual visual={{ art: 'grill', photo: g.photo, alt: g.alt }} sizes="(min-width: 768px) 33vw, 50vw" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true" />
            <p className="absolute inset-x-0 bottom-0 translate-y-2 p-4 font-display text-xl italic text-cream-50 transition-transform duration-300 group-hover:translate-y-0 md:p-6 md:text-2xl">
              {g.label}
            </p>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  )
}
