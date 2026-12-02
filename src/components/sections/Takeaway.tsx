import { m } from 'framer-motion'
import { takeaway } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { fadeRight, viewportOnce } from '@/lib/motion'
import { ButtonLink } from '../ui/Button'
import { Visual } from '../ui/Visual'
import { photos } from '@/content/photos'
import { Icon } from '../ui/Icon'
import { Reveal, RevealGroup } from '../ui/Reveal'

/** Cozido photo in a round "tacho" frame with the weekend badge. */
function CozidoPlate() {
  return (
    <div className="relative mx-auto aspect-square w-full">
      <div className="absolute inset-[4%] rounded-full bg-ink-950 shadow-card-hover" aria-hidden="true" />
      <div className="absolute inset-[7%] overflow-hidden rounded-full border-4 border-ink-950">
        <Visual visual={{ art: 'grill', photo: photos.cozido, alt: 'Cozido à portuguesa' }} sizes="(min-width: 1024px) 28rem, 80vw" className="h-full w-full object-cover" />
      </div>
      <span className="absolute left-[-3%] top-[44%] h-[12%] w-[9%] rounded-l-full border-[6px] border-r-0 border-ink-950" aria-hidden="true" />
      <span className="absolute right-[-3%] top-[44%] h-[12%] w-[9%] rounded-r-full border-[6px] border-l-0 border-ink-950" aria-hidden="true" />
      <div className="absolute bottom-[6%] right-[4%] grid h-24 w-24 place-items-center rounded-full bg-ember-600 text-center font-display uppercase leading-none text-white shadow-card-hover">
        <span className="absolute inset-1.5 animate-spin-slow rounded-full border-2 border-dashed border-white/50" aria-hidden="true" />
        <span>
          <span className="block text-2xl font-bold">Sáb</span>
          <span className="block text-xs tracking-widest">& Dom</span>
        </span>
      </div>
      <span className="pointer-events-none absolute -left-2 top-[2%] -rotate-12 font-script text-6xl text-ink-950 md:text-7xl" aria-hidden="true">
        Cozido
      </span>
    </div>
  )
}

export function Takeaway() {
  return (
    <section id="cozido" aria-labelledby="takeaway-title" className="relative overflow-hidden bg-gold-400 text-ink-950">
      <div className="absolute -left-16 -top-16 h-64 w-64 animate-spin-slow opacity-15" aria-hidden="true">
        <img src="/images/brand/logo-512.png" alt="" width={512} height={512} className="h-full w-full rounded-full grayscale" />
      </div>
      <div className="container-site relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.1fr_1fr]">
        <RevealGroup>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-4 py-1.5 font-display text-sm uppercase tracking-widest text-gold-300">
              <Icon name="clock" className="h-4 w-4" /> {takeaway.kicker}
            </p>
          </Reveal>
          <Reveal>
            <h2 id="takeaway-title" className="mt-5 font-display text-section font-bold uppercase">
              <span className="block">{takeaway.title[0]}</span>
              <span className="block text-ember-700">{takeaway.title[1]}</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="mt-4 max-w-lg text-lg text-ink-900">{takeaway.text}</p>
          </Reveal>
          <Reveal as="ul" className="mt-6 grid gap-3 sm:grid-cols-3">
            {takeaway.features.map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-xl bg-cream-50/60 px-3 py-2 text-sm font-semibold">
                <Icon name="check" className="h-4 w-4 shrink-0 text-basil-600" />
                {f}
              </li>
            ))}
          </Reveal>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={restaurant.phone.href} variant="dark">
              <span className="inline-flex items-center gap-2">
                <Icon name="phone" className="h-4 w-4" /> {restaurant.phone.display}
              </span>
            </ButtonLink>
            <ButtonLink href={restaurant.phone.whatsapp} target="_blank" rel="noopener noreferrer" variant="primary">
              <span className="inline-flex items-center gap-2">
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </span>
            </ButtonLink>
          </Reveal>
        </RevealGroup>

        <m.div
          className="mx-auto w-full max-w-md"
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <CozidoPlate />
        </m.div>
      </div>
    </section>
  )
}
