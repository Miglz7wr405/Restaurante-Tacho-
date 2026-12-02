import { m } from 'framer-motion'
import { showcase } from '@/content/home'
import { formatItemPrice } from '@/content/restaurant'
import type { MenuItem } from '@/content/types'
import { viewportOnce } from '@/lib/motion'
import { ButtonLink } from '../ui/Button'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Visual } from '../ui/Visual'

function Row({ item }: { item: MenuItem }) {
  return (
    <Reveal as="li" className="group flex items-center gap-4 border-b border-cream-50/10 py-5 last:border-0">
      <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-gold-500/50 md:h-16 md:w-16">
        {item.visual?.photo && (
          <Visual visual={item.visual} sizes="4rem" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-3">
          <span className="font-display text-base font-semibold uppercase tracking-wide text-cream-50 md:text-lg">{item.name}</span>
          <span className="mb-1 flex-1 border-b border-dotted border-cream-50/25" aria-hidden="true" />
          <span className="shrink-0 font-display text-base text-gold-400 md:text-lg">{formatItemPrice(item.price)}</span>
        </span>
        {item.description && <span className="mt-1 line-clamp-2 block text-sm text-cream-100/60">{item.description}</span>}
      </span>
    </Reveal>
  )
}

/** Two columns of dishes around a tall oval photo, as in the reference's "collection" block. */
export function MenuShowcase() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="section-pad bg-ink-900">
      <div className="container-site">
        <SectionHeading id="menu-title" script="Pratos de sempre" title="A nossa carta" text="Petiscos, carnes, peixe e tachos: um pouco do que o espera à mesa. Os pratos sem preço variam com o mercado." />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
          <RevealGroup as="ul" className="frame px-5 py-2 md:px-7">
            {showcase.left.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </RevealGroup>

          <m.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.9 } }}
            viewport={viewportOnce}
            className="relative mx-auto hidden w-72 lg:block xl:w-80"
          >
            <div className="absolute -inset-3 rounded-[999px] border border-gold-500/40" aria-hidden="true" />
            <div className="overflow-hidden rounded-[999px]">
              <Visual visual={{ art: 'grill', photo: showcase.photo, alt: showcase.alt }} sizes="20rem" className="aspect-[3/5] w-full object-cover" />
            </div>
          </m.div>

          <RevealGroup as="ul" className="frame px-5 py-2 md:px-7">
            {showcase.right.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </RevealGroup>
        </div>

        <div className="mt-12 text-center">
          <ButtonLink href="/menu/" arrow>
            Ver o menu completo
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
