import { m, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { hero } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { EASE_SMOOTH } from '@/lib/motion'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'

/** Pick the portrait cut on phones, the landscape cut elsewhere. */
function useVideoSource() {
  const [src, setSrc] = useState<{ src: string; poster: string } | null>(null)
  useEffect(() => {
    const mq = window.matchMedia('(max-aspect-ratio: 4/5)')
    const pick = () => setSrc(mq.matches ? hero.video.mobile : hero.video.desktop)
    pick()
    mq.addEventListener('change', pick)
    return () => mq.removeEventListener('change', pick)
  }, [])
  return src
}

/** A line of the title that slides up from behind a mask. */
function Line({ children, delay, className = '' }: { children: string; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <m.span className={`block ${className}`} initial={{ y: '105%' }} animate={{ y: 0, transition: { duration: 1.1, delay, ease: EASE_SMOOTH } }}>
        {children}
      </m.span>
    </span>
  )
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE_SMOOTH } },
})

/** Full-screen promo video behind the title (poster only when the visitor prefers reduced motion). */
export function HeroVideo() {
  const source = useVideoSource()
  const ref = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(true)
  // Depth on scroll: the film zooms in slightly while the title drifts up and fades.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  useEffect(() => {
    const v = ref.current
    if (!v || !source) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause()
      setPlaying(false)
      return
    }
    void v.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    )
  }, [source])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) void v.play().then(() => setPlaying(true))
    else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink-950 text-center text-cream-50"
    >
      <m.div style={{ scale: videoScale }} className="absolute inset-0 -z-20" aria-hidden="true">
        {source && (
          <video ref={ref} key={source.src} src={source.src} poster={source.poster} muted loop playsInline autoPlay preload="auto" className="h-full w-full object-cover" />
        )}
      </m.div>
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-ink-950/50" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_10%,theme(colors.ink.950/0.8)_85%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink-950 to-transparent" aria-hidden="true" />

      <m.div style={{ y: contentY, opacity: contentOpacity }} className="container-site pb-44 pt-[calc(theme(spacing.nav)+2rem)] md:pb-48">
        <m.p className="eyebrow justify-center !text-gold-300 before:hidden" {...fade(0.2)}>
          {hero.eyebrow}
        </m.p>
        <h1 id="inicio-title" className="mx-auto mt-6 max-w-5xl font-display text-hero text-white drop-shadow-[0_4px_30px_rgb(0_0_0_/_0.45)]">
          <Line delay={0.35}>{hero.title[0]}</Line>
          <Line delay={0.5} className="italic text-gold-300">
            {hero.title[1]}
          </Line>
        </h1>
        <m.p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg" {...fade(0.9)}>
          {hero.text}
        </m.p>
        <m.div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" {...fade(1.1)}>
          <ButtonLink href="/#reservas" arrow className="w-full max-w-[16rem] justify-between sm:w-auto">
            Reservar mesa
          </ButtonLink>
          <ButtonLink href="/menu/" variant="outline" arrow className="w-full max-w-[16rem] justify-between sm:w-auto">
            Ver o menu
          </ButtonLink>
        </m.div>
      </m.div>

      <m.div className="absolute inset-x-0 bottom-10 border-t border-cream-50/10 md:bottom-16" {...fade(1.4)}>
        <div className="container-site flex items-center justify-between gap-4 py-5 text-[0.82rem] text-white/75">
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 hover:text-gold-300 md:inline-flex">
            <Icon name="pin" className="h-4 w-4 text-gold-400" /> {restaurant.address.street}, {restaurant.address.city}
          </a>
          <a href="#destaques" className="mx-auto flex flex-col items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] md:mx-0">
            Descobrir
            <span className="relative block h-10 w-px overflow-hidden bg-cream-50/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollcue bg-gold-400" />
            </span>
          </a>
          <span className="hidden items-center gap-3 md:inline-flex">
            <Icon name="clock" className="h-4 w-4 text-gold-400" /> {restaurant.hoursSummary}
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
              className="ml-3 grid h-9 w-9 place-items-center rounded-full border border-cream-50/25 hover:border-gold-400 hover:text-gold-400"
            >
              <Icon name={playing ? 'pause' : 'play'} className="h-3.5 w-3.5" />
            </button>
          </span>
        </div>
      </m.div>
    </section>
  )
}
