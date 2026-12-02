import { marqueeWords } from '@/content/home'

/** Slow scrolling band of dish names between gold rules (replaces the reference's partner logos). */
export function Marquee() {
  const words = [...marqueeWords, ...marqueeWords]
  return (
    <div className="overflow-hidden border-y border-cream-50/10 bg-ink-950 py-7" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {words.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-3xl italic text-cream-50/80 md:text-4xl">
            {w}
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold-500" fill="currentColor">
              <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
