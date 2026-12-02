import { Reveal, RevealGroup } from './Reveal'

interface SectionHeadingProps {
  id?: string
  script: string
  title: string
  text?: string
  tone?: 'light' | 'dark'
  align?: 'center' | 'left'
}

/** Script kicker between gold rules, serif uppercase title, optional intro. */
export function SectionHeading({ id, script, title, text, align = 'center' }: SectionHeadingProps) {
  const center = align === 'center'
  return (
    <RevealGroup as="header" className={`flex max-w-2xl flex-col ${center ? 'mx-auto items-center text-center' : 'items-start text-left'}`}>
      <Reveal>
        <p className={`font-script text-4xl text-gold-400 md:text-5xl ${center ? 'kicker-lines' : ''}`}>{script}</p>
      </Reveal>
      <Reveal>
        <h2 id={id} className="mt-2 font-display text-section font-semibold uppercase text-cream-50">
          {title}
        </h2>
      </Reveal>
      {text && (
        <Reveal>
          <p className="mt-4 text-base leading-relaxed text-cream-100/70 md:text-lg">{text}</p>
        </Reveal>
      )}
    </RevealGroup>
  )
}
