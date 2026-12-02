import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navLinks, restaurant, socials } from '@/content/restaurant'
import { useScrolled } from '@/hooks/useScrolled'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { LogoMark } from '../ui/Logo'

const LEFT = navLinks.slice(0, 3)
const RIGHT = navLinks.slice(3)

function NavItem({ href, label, current }: { href: string; label: string; current?: string }) {
  const active = href === current
  return (
    <li>
      <a
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`group relative py-2 text-xs font-bold uppercase tracking-[0.22em] transition-colors hover:text-gold-400 ${active ? 'text-gold-400' : 'text-cream-50/90'}`}
      >
        {label}
        <span
          className={`absolute inset-x-0 -bottom-0.5 h-px origin-center bg-gold-400 transition-transform duration-300 ease-smooth group-hover:scale-x-100 ${active ? 'scale-x-100' : 'scale-x-0'}`}
        />
      </a>
    </li>
  )
}

/** Top info bar (desktop) + header with the round logo in the middle and the links split either side. */
export function Navbar({ current }: { current?: string }) {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-50 print:hidden">
      <div
        className={`hidden border-b border-cream-50/10 text-[0.7rem] text-cream-100/70 transition-[margin,opacity] duration-300 lg:block ${
          solid ? '-mt-10 opacity-0' : 'mt-0 opacity-100'
        }`}
      >
        <div className="container-site flex h-10 items-center justify-between">
          <a href={restaurant.phone.href} className="inline-flex items-center gap-2 hover:text-gold-400">
            <Icon name="phone" className="h-3.5 w-3.5 text-gold-400" /> Reservas: {restaurant.phone.display}
          </a>
          <ul className="flex items-center gap-4" aria-label="Redes sociais">
            {socials
              .filter((s) => s.href && s.icon !== 'phone')
              .map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:text-gold-400">
                    <Icon name={s.icon} className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
          </ul>
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold-400">
            <Icon name="pin" className="h-3.5 w-3.5 text-gold-400" /> {restaurant.address.street}, {restaurant.address.city}
          </a>
        </div>
      </div>

      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          solid ? 'bg-ink-950/95 shadow-card backdrop-blur-md' : 'bg-gradient-to-b from-ink-950/70 to-transparent'
        }`}
      >
        <div className="container-site grid h-nav grid-cols-[1fr_auto_1fr] items-center gap-4">
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {LEFT.map((l) => (
                <NavItem key={l.href} {...l} current={current} />
              ))}
            </ul>
          </nav>
          <span className="lg:hidden" />

          <a href="/#inicio" aria-label="no Tacho, voltar ao início" className="group flex flex-col items-center">
            <LogoMark className={`rounded-full ring-2 ring-gold-500/70 transition-all duration-300 ${solid ? 'h-12 w-12' : 'h-14 w-14 lg:h-16 lg:w-16'}`} />
          </a>

          <div className="flex items-center justify-end gap-8">
            <nav aria-label="Navegação secundária" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {RIGHT.map((l) => (
                  <NavItem key={l.href} {...l} current={current} />
                ))}
              </ul>
            </nav>
            <ButtonLink href="/#reservas" className="hidden px-5 py-2.5 sm:inline-flex">
              Reservar
            </ButtonLink>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center text-cream-50 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Navegação móvel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-cream-50/10 bg-ink-950 lg:hidden"
          >
            <ul className="container-site flex flex-col py-4 text-center">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={link.href === current ? 'page' : undefined}
                    className={`block py-3 font-display text-xl uppercase tracking-wider hover:text-gold-400 ${
                      link.href === current ? 'text-gold-400' : 'text-cream-50'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <ButtonLink href="/#reservas" onClick={() => setOpen(false)} className="w-full">
                  Reservar mesa
                </ButtonLink>
              </li>
              <li className="pt-4 text-sm text-cream-100/70">
                <a href={restaurant.phone.href}>{restaurant.phone.display}</a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
