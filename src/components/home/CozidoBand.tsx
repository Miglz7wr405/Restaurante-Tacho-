import { m } from 'framer-motion'
import { cozido } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { fadeLeft, fadeRight, viewportOnce } from '@/lib/motion'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Visual } from '../ui/Visual'

/** Text on the left, round photo inside a slowly turning dashed ring on the right. */
export function CozidoBand() {
  return (
    <section id="cozido" aria-labelledby="cozido-title" className="section-pad relative overflow-hidden bg-ink-900">
      <img src="/images/brand/logo-512.png" alt="" width={512} height={512} className="pointer-events-none absolute -left-24 -top-24 w-80 rounded-full opacity-[0.04] grayscale" aria-hidden="true" />
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <m.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <p className="font-script text-4xl text-gold-400 md:text-5xl">{cozido.kicker}</p>
          <h2 id="cozido-title" className="mt-1 font-display text-section font-semibold uppercase text-cream-50">
            {cozido.title}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-cream-100/75">{cozido.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#reservas">Reservar mesa</ButtonLink>
            <ButtonLink href={restaurant.instagram} target="_blank" rel="noopener noreferrer" variant="outline">
              <span className="inline-flex items-center gap-2">
                <Icon name="instagram" className="h-4 w-4" /> Ver datas
              </span>
            </ButtonLink>
          </div>
        </m.div>

        <m.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-gold-500/50" aria-hidden="true" />
          <div className="absolute inset-[6%] overflow-hidden rounded-full shadow-glow">
            <Visual visual={{ art: 'grill', photo: cozido.photo, alt: 'Cozido à portuguesa' }} sizes="28rem" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -right-2 top-[8%] grid h-24 w-24 place-items-center rounded-full bg-gold-500 text-center text-ink-950 shadow-card-hover">
            <span>
              <span className="block font-display text-2xl font-semibold leading-none">Sáb</span>
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em]">& Dom</span>
            </span>
          </div>
        </m.div>
      </div>
    </section>
  )
}
