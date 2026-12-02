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
  return <video ref={ref} src={video.src} poster={video.poster} width={video.width} height={video.height} muted loop playsInline preload="metadata" aria-label={video.title} className="h-full w-full object-cover" />
}

function VideoCard({ video }: { video: VideoEntry }) {
  return (
    <figure>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-950 shadow-card-hover" style={{ aspectRatio: '9 / 14' }}>
        {video.ambient ? (
          <AmbientVideo video={video} />
        ) : (
          <video src={video.src} poster={video.poster} width={video.width} height={video.height} controls playsInline preload="none" aria-label={video.title} className="h-full w-full object-cover" />
        )}
      </div>
      <figcaption className="mt-3 text-center text-sm text-ink-700/70">{video.credit ?? video.title}</figcaption>
    </figure>
  )
}

/** Cream section: our reel, the published review and the reviewer's video. */
export function VideosReview() {
  const [reel, visit] = videos
  return (
    <section id="videos" aria-labelledby="videos-title" className="sheet section-pad bg-cream-100">
      <div className="container-site">
        <SectionHeading id="videos-title" script="Em vídeo" title="Dizem *de nós*" />

        <RevealGroup className="mt-14 grid items-center gap-10 md:grid-cols-[1fr_1.15fr_1fr] lg:gap-14">
          <Reveal className="order-2 mx-auto w-full max-w-xs md:order-1">{reel && <VideoCard video={reel} />}</Reveal>
          <Reveal className="order-1 text-center md:order-2">
            <span className="font-display text-7xl leading-none text-gold-500" aria-hidden="true">
              “
            </span>
            <blockquote>
              <p className="-mt-4 font-display text-[2rem] leading-tight text-ink-950 md:text-[2.4rem]">{review.quote}</p>
              <p className="mx-auto mt-5 max-w-sm leading-relaxed text-ink-700/75">{review.detail}</p>
              <footer className="mt-6">
                <cite className="not-italic">
                  <span className="block text-lg font-semibold text-ink-950">{review.author}</span>
                  <span className="text-sm text-ink-700/60">Crítica gastronómica no Instagram</span>
                </cite>
              </footer>
            </blockquote>
            <div className="mt-8">
              <ButtonLink href={restaurant.instagram} target="_blank" rel="noopener noreferrer" variant="light">
                <span className="inline-flex items-center gap-2">
                  <Icon name="instagram" className="h-4 w-4" /> Siga @no_tacho
                </span>
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal className="order-3 mx-auto w-full max-w-xs">{visit && <VideoCard video={visit} />}</Reveal>
        </RevealGroup>
      </div>
    </section>
  )
}
