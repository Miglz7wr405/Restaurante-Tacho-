import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE_SMOOTH } from '@/lib/motion'

/** Curtain reveal: the frame opens from the bottom while the photo settles from a slight zoom. */
export function ImageReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, delay, ease: EASE_SMOOTH } }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <m.div
        className="h-full w-full"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1, transition: { duration: 1.6, delay, ease: EASE_SMOOTH } }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      >
        {children}
      </m.div>
    </m.div>
  )
}
