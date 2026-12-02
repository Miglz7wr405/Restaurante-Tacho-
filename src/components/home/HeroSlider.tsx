import { AnimatePresence, m } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { heroSlides } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { EASE_SMOOTH } from '@/lib/motion'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'

const SLIDE_MS = 7000 // must match animate-slide-progress in tailwind.config.ts

/** Full-bleed photo slider: slow zoom on the photo, centred serif title, dots, swipe and pause. */
export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const total = heroSlides.length
  const slide = heroSlides[index] ?? heroSlides[0]!

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => go(index + 1), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [index, paused, go])

  return (
    <section
      id="inicio"
      aria-roledescription="carrossel"
      aria-label="Destaques do no Tacho"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink-950 text-center text-cream-50"
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchX.current
        const end = e.changedTouches[0]?.clientX
        touchX.current = null
        if (start == null || end == null || Math.abs(end - start) < 40) return
        go(index + (end < start ? 1 : -1))
      }}
    >
      <h1 className="sr-only">
        {restaurant.legalName}, {restaurant.address.street}, {restaurant.address.city}
      </h1>

      <AnimatePresence initial={false}>
        <m.div
          key={slide.id}
          className="absolute inset-0 -z-20 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 1.2 } }}
          exit={{ opacity: 0, transition: { duration: 1.2 } }}
          aria-hidden="true"
        >
          <picture>
            <source srcSet={slide.photo.webpSet} type="image/webp" sizes="100vw" />
            <img
              src={slide.photo.jpg}
              srcSet={slide.photo.jpgSet}
              sizes="100vw"
              alt=""
              width={slide.photo.width}
              height={slide.photo.height}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="h-full w-full animate-kenburns object-cover"
            />
          </picture>
        </m.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-ink-950/60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,theme(colors.ink.950/0.75)_80%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink-950 to-transparent" aria-hidden="true" />

      <p className="absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[0.7rem] font-bold uppercase tracking-[0.35em] text-cream-100/60 xl:block" style={{ transformOrigin: 'center' }}>
        Reservas {restaurant.phone.display}
      </p>

      <div className="container-site relative pb-24 pt-[calc(theme(spacing.nav)+3rem)]" aria-live={paused ? 'polite' : 'off'}>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={slide.id}
            role="group"
            aria-roledescription="diapositivo"
            aria-label={`${index + 1} de ${total}: ${slide.title.join(' ')}`}
            className="mx-auto max-w-4xl"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
              exit: { opacity: 0, transition: { duration: 0.35 } },
            }}
          >
            {[
              <p key="k" className="font-script text-4xl text-gold-400 md:text-5xl">
                {slide.kicker}
              </p>,
              <h2 key="t" className="mt-3 font-display text-hero font-semibold uppercase">
                <span className="block">{slide.title[0]}</span>
                <span className="block italic text-gold-300 [text-transform:none]">{slide.title[1]}</span>
              </h2>,
              <p key="s" className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream-100/85 md:text-lg">
                {slide.text}
              </p>,
              <div key="c" className="mt-9 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/#reservas">Reservar mesa</ButtonLink>
                <ButtonLink href="/menu/" variant="outline">
                  Ver o menu
                </ButtonLink>
              </div>,
            ].map((node, i) => (
              <m.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SMOOTH } },
                }}
              >
                {node}
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Escolher destaque">
          {heroSlides.map((s, i) => {
            const active = i === index
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Destaque ${i + 1}: ${s.title.join(' ')}`}
                onClick={() => go(i)}
                className="grid h-11 w-8 place-items-center"
              >
                <span
                  className={`relative block h-3 w-3 rounded-full border transition-colors ${
                    active ? 'border-gold-400 bg-gold-400' : 'border-cream-50/70 bg-transparent hover:border-gold-400'
                  }`}
                >
                  {active && <span className="absolute -inset-1.5 rounded-full border border-gold-400/60" />}
                </span>
              </button>
            )
          })}
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? 'Retomar carrossel' : 'Pausar carrossel'}
          className="grid h-11 w-11 place-items-center text-cream-50/70 hover:text-gold-400"
        >
          <Icon name={paused ? 'play' : 'pause'} className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
