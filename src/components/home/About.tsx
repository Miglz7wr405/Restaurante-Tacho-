import { m } from 'framer-motion'
import { pillars } from '@/content/home'
import { photos } from '@/content/photos'
import { restaurant } from '@/content/restaurant'
import { fadeLeft, fadeRight, viewportOnce } from '@/lib/motion'
import { LineIcon } from '../ui/LineIcon'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { Visual } from '../ui/Visual'

/** Feature list in a framed dark card, beside an overlapping photo collage. */
export function About() {
  return (
    <section id="casa" aria-labelledby="casa-title" className="section-pad bg-ink-950">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <m.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce} className="frame p-8 md:p-12">
          <p className="font-script text-4xl text-gold-400">A nossa casa</p>
          <h2 id="casa-title" className="mt-1 font-display text-3xl font-semibold uppercase text-cream-50 md:text-4xl">
            Cozinha portuguesa, sem pressa
          </h2>
          <RevealGroup as="ul" className="mt-10 space-y-9">
            {pillars.map((p) => (
              <Reveal as="li" key={p.title} className="flex gap-5">
                <span className="grid h-16 w-16 shrink-0 place-items-center border border-gold-500/40 text-gold-400">
                  <LineIcon name={p.icon} className="h-9 w-9" />
                </span>
                <span>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-cream-50">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-100/70">{p.text}</p>
                </span>
              </Reveal>
            ))}
          </RevealGroup>
        </m.div>

        <m.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative pb-16 sm:pb-24">
          <div className="overflow-hidden">
            <Visual
              visual={{ art: 'grill', photo: photos.chanfanaTacho, alt: 'Chanfana a ser servida do tacho de barro' }}
              sizes="(min-width: 1024px) 40rem, 90vw"
              className="aspect-[4/3.4] w-full object-cover transition-transform duration-700 ease-smooth hover:scale-105"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[46%] border-[6px] border-ink-950 shadow-card-hover sm:w-[42%]">
            <Visual visual={{ art: 'grill', photo: photos.croquetes, alt: 'Croquetes de fumeiro do Barroso' }} sizes="18rem" className="aspect-square w-full object-cover" />
          </div>
          <div className="absolute bottom-6 left-4 grid h-28 w-28 place-items-center rounded-full bg-gold-500 text-center text-ink-950 shadow-card-hover sm:left-8 sm:h-32 sm:w-32">
            <span className="absolute inset-1.5 animate-spin-slow rounded-full border border-dashed border-ink-950/40" aria-hidden="true" />
            <span>
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.25em]">Desde</span>
              <span className="block font-display text-4xl font-semibold leading-none">{restaurant.founded}</span>
            </span>
          </div>
        </m.div>
      </div>
    </section>
  )
}
