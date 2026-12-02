import { photos } from '@/content/photos'
import { menuItemCount, menuSections } from '@/content/menu'
import { restaurant } from '@/content/restaurant'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { Visual } from '../ui/Visual'

export function MenuHero() {
  return (
    <header className="relative isolate overflow-hidden bg-ink-950 pb-16 pt-[calc(theme(spacing.nav)+5rem)] text-center text-cream-50 md:pb-24 print:hidden">
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        <Visual visual={{ art: 'grill', photo: photos.tabuaCapa, alt: '' }} priority sizes="100vw" className="h-full w-full animate-kenburns object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink-950/70" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink-950 to-transparent" aria-hidden="true" />
      <RevealGroup className="container-site mx-auto max-w-2xl">
        <Reveal>
          <p className="font-script text-4xl text-gold-400 md:text-5xl">O nosso</p>
        </Reveal>
        <Reveal>
          <h1 className="font-display text-hero font-semibold uppercase">Menu</h1>
        </Reveal>
        <Reveal>
          <p className="mt-4 text-lg text-cream-100/85">
            {menuItemCount} pratos e bebidas em {menuSections.length} secções. Preços em euros.
          </p>
        </Reveal>
        <Reveal>
          <p className="mt-2 font-script text-2xl text-gold-300">{restaurant.slogan}</p>
        </Reveal>
      </RevealGroup>
    </header>
  )
}
