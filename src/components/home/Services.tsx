import { services } from '@/content/home'
import { Icon } from '../ui/Icon'
import { Reveal, RevealGroup } from '../ui/Reveal'

export function Services() {
  return (
    <section aria-label="Porque vir ao no Tacho" className="bg-ink-950 py-16 md:py-20">
      <RevealGroup as="ul" className="container-site grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <Reveal as="li" key={s.title} className="group text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center text-gold-400 transition-transform duration-300 group-hover:-translate-y-1">
              <Icon name={s.icon} className="h-9 w-9" />
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-wide text-cream-50">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-cream-100/65">{s.text}</p>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  )
}
