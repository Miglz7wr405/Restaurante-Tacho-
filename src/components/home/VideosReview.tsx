import { useEffect, useRef } from 'react'
import { review, videos } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type VideoEntry = (typeof videos)[number]

/** Muted loop that plays only while on screen (never with reduced motion). */
function AmbientVideo({ video }: { video: VideoEntry }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? void el.play().catch(() => undefined) : el.pause()), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <video ref={ref} src={video.src} poster={video.poster} width={video.width} height={video.height} muted loop playsInline preload="metadata" aria-label={video.title} className="h-full w-full object-cover" />
  )
}

function VideoCard({ video }: { video: VideoEntry }) {
  return (
    <figure className="frame overflow-hidden p-2">
      <div className="relative bg-ink-950" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
        {video.ambient ? (
          <AmbientVideo video={video} />
        ) : (
          <video src={video.src} poster={video.poster} width={video.width} height={video.height} controls playsInline preload="none" aria-label={video.title} className="h-full w-full object-cover" />
        )}
      </div>
      <figcaption className="px-2 pb-1 pt-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-cream-100/60">
        {video.credit ?? video.title}
      </figcaption>
    </figure>
  )
}

/** Our reel, the published review quote and the reviewer's video, side by side. */
export function VideosReview() {
  const [reel, visit] = videos
  return (
    <section id="videos" aria-labelledby="videos-title" className="section-pad bg-ink-900">
      <div className="container-site">
        <SectionHeading id="videos-title" script="Em vídeo" title="Dizem de nós" />

        <RevealGroup className="mt-14 grid items-center gap-10 md:grid-cols-[1fr_1.2fr_1fr]">
          <Reveal className="order-2 md:order-1">{reel && <VideoCard video={reel} />}</Reveal>
          <Reveal className="order-1 text-center md:order-2">
            <span className="font-display text-8xl leading-none text-gold-500" aria-hidden="true">
              “
            </span>
            <blockquote>
              <p className="-mt-6 font-display text-4xl italic leading-snug text-cream-50 md:text-4xl">{review.quote}</p>
              <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-cream-100/65">{review.detail}</p>
              <footer className="mt-6">
                <span className="mx-auto mb-4 block h-px w-12 bg-gold-500" aria-hidden="true" />
                <cite className="not-italic">
                  <span className="block font-display text-3xl italic text-gold-400">{review.author}</span>
                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.25em] text-cream-100/50">Crítica gastronómica no Instagram</span>
                </cite>
              </footer>
            </blockquote>
            <div className="mt-8">
              <ButtonLink href={restaurant.instagram} target="_blank" rel="noopener noreferrer" variant="outline">
                <span className="inline-flex items-center gap-2">
                  <Icon name="instagram" className="h-4 w-4" /> Siga @no_tacho
                </span>
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal className="order-3">{visit && <VideoCard video={visit} />}</Reveal>
        </RevealGroup>
      </div>
    </section>
  )
}
