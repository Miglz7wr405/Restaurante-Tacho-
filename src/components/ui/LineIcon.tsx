/** Thin gold line icons for the feature blocks. */
export type LineIconName = 'pot' | 'leaf' | 'book'

const PATHS: Record<LineIconName, JSX.Element> = {
  pot: (
    <>
      <path d="M8 18h32v6a12 12 0 0 1-12 12h-8A12 12 0 0 1 8 24z" />
      <path d="M8 21H3m40 0h-3M6 18h36M18 14v-2h12v2" />
      <path d="M17 8c0-2 2-2 2-4m5 4c0-2 2-2 2-4m5 4c0-2 2-2 2-4" />
      <path d="M14 40h20" />
    </>
  ),
  leaf: (
    <>
      <path d="M40 6C20 6 8 16 8 30c0 5 2 9 4 12C14 26 24 18 34 14 26 20 18 28 14 42c16 2 28-8 28-24 0-4-1-8-2-12z" />
    </>
  ),
  book: (
    <>
      <path d="M24 12c-5-4-12-5-18-4v28c6-1 13 0 18 4 5-4 12-5 18-4V8c-6-1-13 0-18 4z" />
      <path d="M24 12v28M11 16c3 0 6 1 8 2m-8 5c3 0 6 1 8 2m10-7c2-1 5-2 8-2m-8 9c2-1 5-2 8-2" />
    </>
  ),
}

export function LineIcon({ name, className }: { name: LineIconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  )
}
