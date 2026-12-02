import { AnimatePresence, m } from 'framer-motion'
import { useState } from 'react'
import { menuTabs } from '@/content/home'
import { formatItemPrice } from '@/content/restaurant'
import type { MenuItem } from '@/content/types'
import { EASE_SMOOTH } from '@/lib/motion'
import { ButtonLink } from '../ui/Button'
import { ImageReveal } from '../ui/ImageReveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Visual } from '../ui/Visual'

function Row({ item, index }: { item: MenuItem; index: number }) {
  const priced = item.price !== undefined
  return (
    <m.li
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.05, ease: EASE_SMOOTH } }}
      className="group flex items-center gap-4 border-b border-white/[0.07] py-4 last:border-0"
    >
      <span className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-ink-800">
        {item.visual?.photo && <Visual visual={item.visual} sizes="4rem" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-3">
          <span className="font-display text-xl leading-snug text-cream-50 transition-colors group-hover:text-gold-300">{item.name}</span>
          <span className="mb-1.5 hidden flex-1 border-b border-dotted border-white/15 sm:block" aria-hidden="true" />
          <span className={`ml-auto shrink-0 text-sm font-semibold ${priced ? 'text-gold-300' : 'text-cream-100/50'}`}>{priced ? formatItemPrice(item.price) : 'Na sala'}</span>
        </span>
        {item.description && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-cream-100/55">{item.description}</span>}
      </span>
    </m.li>
  )
}

/** Dark sheet: category tabs, an arched photo that changes with the tab, and the dishes. */
export function MenuShowcase() {
  const [active, setActive] = useState(menuTabs[0]?.id ?? '')
  const tab = menuTabs.find((t) => t.id === active) ?? menuTabs[0]
  if (!tab) return null

  return (
    <section id="menu" aria-labelledby="menu-title" className="sheet section-pad bg-ink-950">
      <div className="container-site">
        <SectionHeading id="menu-title" tone="dark" script="A nossa carta" title="Do tacho *para a mesa*" text="Escolha uma categoria. Os pratos marcados “Na sala” variam com o mercado: pergunte o preço do dia." />

        <div role="tablist" aria-label="Categorias da carta" className="mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white/[0.06] p-1.5 ring-1 ring-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {menuTabs.map((t) => {
            const on = t.id === tab.id
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="carta-painel"
                onClick={() => setActive(t.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-ink-950' : 'text-cream-100/70 hover:text-cream-50'}`}
              >
                {on && <m.span layoutId="carta-pill" className="absolute inset-0 rounded-full bg-gold-400" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{t.label}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
          <ImageReveal className="relative hidden min-h-[32rem] rounded-b-[2rem] rounded-t-[999px] lg:block">
            <AnimatePresence initial={false}>
              <m.div key={tab.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE_SMOOTH }}>
                <Visual visual={{ art: 'grill', photo: tab.photo, alt: tab.alt }} sizes="22rem" className="h-full w-full object-cover" />
              </m.div>
            </AnimatePresence>
          </ImageReveal>

          <div id="carta-painel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="rounded-[2rem] bg-ink-900 px-5 py-2 ring-1 ring-white/5 md:px-8">
            <ul key={tab.id} className="md:columns-1">
              {tab.items.map((item, i) => (
                <Row key={item.id} item={item} index={i} />
              ))}
            </ul>
          </div>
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
