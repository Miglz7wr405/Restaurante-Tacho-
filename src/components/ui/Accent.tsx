import { Fragment } from 'react'

/** Renders "Pratos que já têm *seguidores*" with the starred words in gold italic. */
export function Accent({ text, className = 'italic text-gold-500' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i} className={`not-italic ${className}`}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
