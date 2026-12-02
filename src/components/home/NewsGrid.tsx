import { news } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { Icon } from '../ui/Icon'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Visual } from '../ui/Visual'

const date = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' })

export function NewsGrid() {
  return (
    <section id="novidades" aria-labelledby="novidades-title" className="sheet section-pad bg-ink-950">
      <div className="container-site">
        <SectionHeading id="novidades-title" tone="dark" script="Novidades" title="O que se passa *no Tacho*" />
        <RevealGroup as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
          {news.map((post) => (
            <Reveal as="li" key={post.id}>
              <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-ink-900 ring-1 ring-white/5 transition-transform duration-300 hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden">
                  <Visual visual={post.visual} sizes="(min-width: 768px) 30vw, 90vw" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <time dateTime={post.date} className="text-sm text-gold-400">
                    {date(post.date)}
                  </time>
                  <h3 className="mt-2 font-display text-2xl text-cream-50">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-100/65">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream-50">
                    Ver no Instagram
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-gold-400 group-hover:text-ink-950">
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
