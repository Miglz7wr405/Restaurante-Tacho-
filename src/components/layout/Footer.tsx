import { useState, type FormEvent } from 'react'
import { news } from '@/content/home'
import { MENU_URL, navLinks, phones, restaurant, socials } from '@/content/restaurant'
import { isValidEmail, whatsappLink } from '@/lib/validation'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'
import { Visual } from '../ui/Visual'

function Subscribe() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Indique um email válido.')
      return
    }
    setError(null)
    setDone(true)
    window.open(
      whatsappLink(restaurant.phone.whatsapp, `Olá! Quero receber as novidades do ${restaurant.legalName}. Email: ${email.trim()}`),
      '_blank',
      'noopener,noreferrer',
    )
  }
  if (done) return <p role="status" className="mt-4 text-sm text-gold-300">Obrigado! Envie a mensagem no WhatsApp para concluir.</p>
  return (
    <form noValidate onSubmit={onSubmit} className="mt-4">
      <label htmlFor="footer-email" className="sr-only">
        Email
      </label>
      <div className="flex">
        <input
          id="footer-email"
          type="email"
          autoComplete="email"
          placeholder="O seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? 'footer-email-error' : undefined}
          className="min-w-0 flex-1 rounded-l-full border border-white/10 bg-white/5 px-5 py-3 text-cream-50 placeholder:text-cream-100/40 focus:border-gold-400 focus:outline-none"
        />
        <button type="submit" aria-label="Subscrever" className="grid w-14 shrink-0 place-items-center rounded-r-full bg-gold-400 text-ink-950 transition-colors hover:bg-gold-300">
          <Icon name="arrow" className="h-5 w-5" />
        </button>
      </div>
      {error && (
        <p id="footer-email-error" className="mt-1 text-sm text-ember-400">
          {error}
        </p>
      )}
    </form>
  )
}

const HEADING = 'font-display text-2xl text-cream-50'

export function Footer() {
  const year = new Date().getFullYear()
  const { address, hours } = restaurant
  return (
    <footer id="contactos" className="bg-ink-950 text-cream-100/70 print:hidden">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed">Subscreva e receba primeiro os fins de semana do Cozido, as semanas temáticas e as novidades da carta.</p>
          <Subscribe />
          <ul className="mt-6 flex gap-2" aria-label="Redes sociais e contactos">
            {socials
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-cream-50 ring-1 ring-white/10 transition-colors hover:bg-gold-400 hover:text-ink-950"
                  >
                    <Icon name={s.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <nav aria-label="Ligações do rodapé">
          <h2 className={HEADING}>Ligações</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold-400">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={MENU_URL} className="text-gold-400 hover:text-gold-300">
                Menu completo →
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={HEADING}>Novidades</h2>
          <ul className="mt-5 space-y-4">
            {news.map((post) => (
              <li key={post.id}>
                <a href="/#novidades" className="group flex items-center gap-4">
                  <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Visual visual={{ ...post.visual, alt: '' }} sizes="4rem" className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-cream-50 group-hover:text-gold-400">{post.title}</span>
                    <time dateTime={post.date} className="text-xs text-cream-100/50">
                      {new Date(`${post.date}T12:00:00`).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </time>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic">
          <h2 className={HEADING}>Contactos</h2>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li className="flex gap-3">
              <Icon name="pin" className="h-5 w-5 shrink-0 text-gold-400" />
              <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                {address.street}, {address.postalCode} {address.city}
              </a>
            </li>
            {phones.map((p) => (
              <li key={p.href} className="flex gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-gold-400" />
                <a href={p.href} className="hover:text-gold-300">
                  {p.label}: {p.display}
                </a>
              </li>
            ))}
            {hours.map((h) => (
              <li key={h.days} className="flex gap-3">
                <Icon name="clock" className="h-5 w-5 shrink-0 text-gold-400" />
                <span>{h.opens ? `${h.days}: ${h.opens} – ${h.closes}` : `Aberto até às ${h.closes}`}</span>
              </li>
            ))}
          </ul>
        </address>
      </div>
      <div className="container-site overflow-hidden" aria-hidden="true">
        <p className="-mb-[0.18em] select-none whitespace-nowrap bg-gradient-to-b from-gold-400/45 via-gold-500/15 to-transparent bg-clip-text text-center font-display text-[24vw] leading-none text-transparent md:text-[15rem]">
          no <span className="italic">Tacho</span>
        </p>
      </div>
      <div className="border-t border-cream-50/10">
        <p className="container-site py-6 text-center text-xs text-cream-100/50">
          © {year} {restaurant.legalName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
