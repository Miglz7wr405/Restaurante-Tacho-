import { useEffect, useRef } from 'react'
import { videos } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type VideoEntry = (typeof videos)[number]

/** Muted, looping clip that only plays while on screen (and never with reduced motion). */
function AmbientVideo({ video }: { video: VideoEntry }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void el.play().catch(() => undefined)
        else el.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      width={video.width}
      height={video.height}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={video.title}
      className="h-full w-full object-cover"
    />
  )
}

export function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="brick-wall section-pad relative isolate overflow-hidden text-cream-50">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,theme(colors.gold.500/0.2),transparent_60%)]" aria-hidden="true" />
      <div className="container-site">
        <SectionHeading
          id="videos-title"
          tone="dark"
          script="Em vídeo"
          title="O no Tacho por dentro"
          text="Os pratos, a sala e quem já se sentou à nossa mesa."
        />

        <RevealGroup as="ul" className="mx-auto mt-12 grid max-w-4xl items-start gap-8 md:grid-cols-2 md:gap-10">
          {videos.map((video, i) => (
            <Reveal as="li" key={video.id} className={i === 1 ? 'md:mt-16' : ''}>
              <figure className="card-lift overflow-hidden rounded-[2rem] border-4 border-ink-800 bg-ink-950">
                <div className="relative bg-ink-950" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
                  {video.ambient ? (
                    <AmbientVideo video={video} />
                  ) : (
                    <video
                      src={video.src}
                      poster={video.poster}
                      width={video.width}
                      height={video.height}
                      controls
                      playsInline
                      preload="none"
                      aria-label={video.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <figcaption className="p-5">
                  <p className="font-script text-3xl text-gold-400">{video.title}</p>
                  <p className="mt-2 text-sm text-cream-100/80">{video.text}</p>
                  {video.credit && <p className="mt-2 text-xs uppercase tracking-widest text-cream-100/50">{video.credit}</p>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 flex justify-center">
          <ButtonLink href={restaurant.instagram} target="_blank" rel="noopener noreferrer" variant="outline">
            <span className="inline-flex items-center gap-2">
              <Icon name="instagram" className="h-4 w-4" /> Siga @no_tacho
            </span>
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
