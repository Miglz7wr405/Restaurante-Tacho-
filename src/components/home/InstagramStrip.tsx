import { instagramStrip } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { Icon } from '../ui/Icon'
import { Visual } from '../ui/Visual'

/** Six square photos edge to edge, with the handle in the middle. */
export function InstagramStrip() {
  return (
    <section aria-label="Instagram @no_tacho" className="relative bg-ink-950">
      <ul className="grid grid-cols-3 md:grid-cols-6">
        {instagramStrip.map((p) => (
          <li key={p.alt} className="group relative aspect-square overflow-hidden">
            <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${p.alt} no Instagram`} className="block h-full">
              <Visual visual={{ art: 'grill', photo: p.photo, alt: '' }} sizes="(min-width: 768px) 17vw, 33vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-ink-950/60 opacity-0 transition-opacity group-hover:opacity-100">
                <Icon name="instagram" className="h-7 w-7 text-gold-400" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={restaurant.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 bg-ink-950 px-6 py-4 text-xs font-medium uppercase tracking-[0.25em] text-cream-50 shadow-card-hover transition-colors hover:bg-gold-500 hover:text-ink-950"
      >
        <Icon name="instagram" className="h-4 w-4" /> @no_tacho
      </a>
    </section>
  )
}
