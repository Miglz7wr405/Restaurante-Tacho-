import { restaurant } from '@/content/restaurant'

/** The round "no Tacho · Cozinha portuguesa" badge (cropped from the restaurant's own logo). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/images/brand/logo-96.png"
      srcSet="/images/brand/logo-96.png 96w, /images/brand/logo-192.png 192w"
      sizes="3rem"
      width={96}
      height={96}
      alt=""
      aria-hidden="true"
      className={className}
    />
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-11 w-11 rounded-full shadow-[0_0_0_2px_theme(colors.gold.500/0.6)]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] font-semibold italic leading-none text-cream-50 print:text-ink-950">{restaurant.name}</span>
        <span className="mt-0.5 font-display text-[0.6rem] tracking-[0.35em] text-gold-400">
          {restaurant.tagline}
        </span>
      </span>
    </span>
  )
}
