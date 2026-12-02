import { m } from 'framer-motion'
import { cozido } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { fadeLeft, fadeRight, viewportOnce } from '@/lib/motion'
import { Accent } from '../ui/Accent'
import { ButtonLink } from '../ui/Button'
import { ImageReveal } from '../ui/ImageReveal'
import { Icon } from '../ui/Icon'
import { Visual } from '../ui/Visual'

/** Wine-red band (the colour of the restaurant's own Cozido posts) with a round photo. */
export function CozidoBand() {
  return (
    <section id="cozido" aria-labelledby="cozido-title" className="sheet bg-cream-100 pb-6 pt-20 md:pb-10 md:pt-28">
      <div className="container-site">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-wine-700 px-6 py-14 text-cream-50 md:px-14 md:py-20">
          <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-wine-600/60 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-wine-800/70 blur-2xl" aria-hidden="true" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <m.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <p className="eyebrow !text-gold-300">{cozido.kicker}</p>
              <h2 id="cozido-title" className="mt-4 font-display text-section">
                <Accent text={cozido.title} className="italic text-gold-300" />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-50/80 md:text-[1.05rem]">{cozido.text}</p>
              <ul className="mt-7 flex flex-wrap gap-2 text-sm">
                {['Sábado e domingo', 'Carnes e enchidos', 'Reserva aconselhada'].map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-inset ring-white/15">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/#reservas" arrow>
                  Reservar mesa
                </ButtonLink>
                <ButtonLink href={restaurant.instagram} target="_blank" rel="noopener noreferrer" variant="outline">
                  <span className="inline-flex items-center gap-2">
                    <Icon name="instagram" className="h-4 w-4" /> Ver datas
                  </span>
                </ButtonLink>
              </div>
            </m.div>

            <m.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-md">
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/30" aria-hidden="true" />
              <ImageReveal className="absolute inset-[5%] rounded-full shadow-card-hover ring-8 ring-white/10">
                <Visual visual={{ art: 'grill', photo: cozido.photo, alt: 'Cozido à portuguesa' }} sizes="28rem" className="h-full w-full object-cover" />
              </ImageReveal>
              <div className="absolute right-0 top-[6%] grid h-24 w-24 place-items-center rounded-full bg-gold-400 text-center text-ink-950 shadow-gold">
                <span>
                  <span className="block font-display text-2xl leading-none">Sáb</span>
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.15em]">& Dom</span>
                </span>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  )
}
