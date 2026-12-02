import { news } from '@/content/home'
import { restaurant } from '@/content/restaurant'
import { Icon } from '../ui/Icon'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Visual } from '../ui/Visual'

const day = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-PT', { day: '2-digit' })
const month = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-PT', { month: 'short' }).replace('.', '')

export function NewsGrid() {
  return (
    <section id="novidades" aria-labelledby="novidades-title" className="section-pad bg-ink-950">
      <div className="container-site">
        <SectionHeading id="novidades-title" script="Da nossa mesa" title="Novidades" />
        <RevealGroup as="ul" className="mt-14 grid gap-8 md:grid-cols-3">
          {news.map((post) => (
            <Reveal as="li" key={post.id}>
              <article className="group h-full">
                <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Visual visual={post.visual} sizes="(min-width: 768px) 30vw, 90vw" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110" />
                    <time dateTime={post.date} className="absolute left-4 top-4 grid h-16 w-16 place-items-center bg-gold-500 text-center leading-none text-ink-950">
                      <span>
                        <span className="block font-display text-2xl font-semibold">{day(post.date)}</span>
                        <span className="block text-[0.65rem] font-bold uppercase tracking-widest">{month(post.date)}</span>
                      </span>
                    </time>
                  </div>
                  <div className="frame border-t-0 p-6">
                    <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-cream-50 transition-colors group-hover:text-gold-400">{post.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-100/65">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-400">
                      Ver no Instagram <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
