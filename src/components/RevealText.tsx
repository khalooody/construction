import { Fragment, type CSSProperties, type ElementType } from 'react'

/**
 * Splits text for the CreditSection4-style scroll reveal.
 *  • split="chars" → per-letter spans (`data-rt-char`) — used for headings.
 *  • split="words" → per-word spans (`data-rt-word`) — used for body / labels.
 *
 * The actual animation lives in `useFeatureReveal`, which scrubs these spans to
 * scroll (so it reverses on scroll-back). Words are kept unbreakable so letters
 * never wrap mid-word.
 */
type Props = {
  text: string
  as?: ElementType
  className?: string
  style?: CSSProperties
  split?: 'chars' | 'words'
  /** Colour applied to the spans (for multi-colour headings, use one per run). */
  color?: string
}

export function RevealText({ text, as: Tag = 'span', className, style, split = 'chars', color }: Props) {
  const words = text.split(' ')

  if (split === 'words') {
    return (
      <Tag className={className} style={style}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span data-rt-word className="inline-block" style={{ color, willChange: 'opacity, filter, transform' }}>{w}</span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </Tag>
    )
  }

  return (
    <Tag className={className} style={style}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap" style={{ color }}>
            {[...w].map((ch, ci) => (
              <span
                key={ci}
                data-rt-char
                className="inline-block"
                style={{ willChange: 'opacity, filter, transform' }}
              >{ch}</span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}
