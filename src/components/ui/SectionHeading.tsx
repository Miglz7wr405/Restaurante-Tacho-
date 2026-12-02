import { Accent } from './Accent'
import { Reveal, RevealGroup } from './Reveal'

interface SectionHeadingProps {
  id?: string
  script: string
  title: string
  text?: string
  tone?: 'light' | 'dark'
  align?: 'center' | 'left'
}

/** Small gold label, large serif title, optional intro. `tone` = colour of the section behind it. */
export function SectionHeading({ id, script, title, text, tone = 'light', align = 'center' }: SectionHeadingProps) {
  const center = align === 'center'
  const dark = tone === 'dark'
  return (
    <RevealGroup as="header" className={`flex max-w-2xl flex-col ${center ? 'mx-auto items-center text-center' : 'items-start text-left'}`}>
      <Reveal>
        <p className={`eyebrow ${dark ? '!text-gold-400' : ''}`}>{script}</p>
      </Reveal>
      <Reveal>
        <h2 id={id} className={`mt-4 font-display text-section ${dark ? 'text-cream-50' : 'text-ink-950'}`}>
          <Accent text={title} className={dark ? 'italic text-gold-300' : 'italic text-gold-500'} />
        </h2>
      </Reveal>
      {text && (
        <Reveal>
          <p className={`mt-4 text-base leading-relaxed md:text-[1.05rem] ${dark ? 'text-cream-100/70' : 'text-ink-700/80'}`}>{text}</p>
        </Reveal>
      )}
    </RevealGroup>
  )
}
