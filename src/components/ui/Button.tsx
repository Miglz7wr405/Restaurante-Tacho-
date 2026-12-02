import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon } from './Icon'

type Variant = 'primary' | 'gold' | 'outline' | 'dark' | 'light'

// Pill buttons: sentence-case label and, with `arrow`, a round arrow chip that nudges on hover.
const VARIANTS: Record<Variant, { box: string; chip: string }> = {
  primary: { box: 'bg-gold-400 text-ink-950 shadow-gold hover:bg-gold-300', chip: 'bg-ink-950 text-gold-300' },
  gold: { box: 'bg-gold-400 text-ink-950 shadow-gold hover:bg-gold-300', chip: 'bg-ink-950 text-gold-300' },
  outline: { box: 'bg-white/10 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md hover:bg-white/20', chip: 'bg-white text-ink-950' },
  dark: { box: 'bg-ink-950 text-cream-50 hover:bg-ink-800', chip: 'bg-gold-400 text-ink-950' },
  light: { box: 'bg-transparent text-ink-950 ring-1 ring-inset ring-ink-950/20 hover:bg-ink-950 hover:text-cream-50', chip: 'bg-ink-950 text-cream-50 group-hover:bg-gold-400 group-hover:text-ink-950' },
}

const BASE =
  'group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-sans text-[0.95rem] font-semibold transition-[background-color,color,transform,box-shadow] duration-300 ease-smooth hover:-translate-y-0.5 active:translate-y-0'

interface Common {
  variant?: Variant
  arrow?: boolean
  children: ReactNode
  className?: string
}

function Inner({ variant, arrow, children }: { variant: Variant; arrow?: boolean; children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={`grid h-9 w-9 place-items-center rounded-full transition-[transform,background-color,color] duration-300 group-hover:translate-x-0.5 ${VARIANTS[variant].chip}`}>
          <Icon name="arrow" className="h-4 w-4" />
        </span>
      )}
    </>
  )
}

const pad = (arrow?: boolean) => (arrow ? 'py-1.5 pl-6 pr-1.5' : 'px-6 py-3')

export function ButtonLink({ variant = 'primary', arrow, children, className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${BASE} ${pad(arrow)} ${VARIANTS[variant].box} ${className}`} {...rest}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </a>
  )
}

export function Button({ variant = 'primary', arrow, children, className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${BASE} ${pad(arrow)} ${VARIANTS[variant].box} ${className}`} {...rest}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </button>
  )
}
