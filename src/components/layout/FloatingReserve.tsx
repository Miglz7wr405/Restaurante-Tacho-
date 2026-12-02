import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { restaurant } from '@/content/restaurant'
import { Icon } from '../ui/Icon'

/** WhatsApp reservation button that appears once the visitor has scrolled past the first screen. */
export function FloatingReserve() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <m.a
          href={`${restaurant.phone.whatsapp}?text=${encodeURIComponent(`Olá ${restaurant.name}! Gostaria de reservar uma mesa.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Reservar por WhatsApp"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_14px_34px_-10px_rgb(37_211_102_/_0.7)] transition-transform hover:-translate-y-0.5 md:pr-6 print:hidden"
        >
          <span className="relative grid h-7 w-7 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/30" aria-hidden="true" />
            <Icon name="whatsapp" className="relative h-7 w-7" />
          </span>
          <span className="hidden text-[0.95rem] font-semibold md:inline">Reservar mesa</span>
        </m.a>
      )}
    </AnimatePresence>
  )
}
