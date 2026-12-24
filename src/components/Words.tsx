import { Fragment, type ElementType, type ReactNode } from 'react'

/** A title that rises line by line when it enters the screen (lib/reveal.ts). Plain text for search engines and screen readers. */
export function Words({ text, as: T = 'h2', className = '', id, children }: { text: string; as?: ElementType; className?: string; id?: string; children?: ReactNode }) {
  const words = text.split(' ')
  return (
    <T className={`words ${className}`.trim()} data-rv="words" id={id}>
      {words.map((w, i) => <Fragment key={i}><span className="w"><span>{w}</span></span>{i < words.length - 1 ? ' ' : ''}</Fragment>)}
      {children}
    </T>
  )
}
