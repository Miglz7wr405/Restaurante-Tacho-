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
  const priced = item.price !== undefined
  return (
    <Reveal as="li" className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white/[0.04]">
      <span className="h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-2xl bg-ink-800">
        {item.visual?.photo && <Visual visual={item.visual} sizes="5rem" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className="font-display text-xl leading-snug text-cream-50">{item.name}</span>
          <span className={`mt-1 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${priced ? 'bg-gold-400 text-ink-950' : 'bg-white/10 text-cream-100/70'}`}>
            {priced ? formatItemPrice(item.price) : 'Na sala'}
          </span>
        </span>
        {item.description && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-cream-100/60">{item.description}</span>}
      </span>
    </Reveal>
  )
}

/** Dark section: two lists of dishes around a tall rounded photo. */
export function MenuShowcase() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="section-pad bg-ink-950">
      <div className="container-site">
        <SectionHeading id="menu-title" tone="dark" script="A nossa carta" title="Petiscos, carnes e tachos" text="Um pouco do que o espera à mesa. Os pratos marcados “Na sala” variam com o mercado: pergunte o preço do dia." />

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_17rem_1fr] lg:gap-8 xl:grid-cols-[1fr_20rem_1fr]">
          <RevealGroup as="ul" className="space-y-1 rounded-[1.75rem] bg-ink-900 p-3 ring-1 ring-white/5 md:p-4">
            {showcase.left.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </RevealGroup>

          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.9 } }}
            viewport={viewportOnce}
            className="relative mx-auto hidden h-full w-full lg:block"
          >
            <div className="h-full min-h-[30rem] overflow-hidden rounded-t-[999px] rounded-b-[1.75rem]">
              <Visual visual={{ art: 'grill', photo: showcase.photo, alt: showcase.alt }} sizes="20rem" className="h-full w-full object-cover" />
            </div>
          </m.div>

          <RevealGroup as="ul" className="space-y-1 rounded-[1.75rem] bg-ink-900 p-3 ring-1 ring-white/5 md:p-4">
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
