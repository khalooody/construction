import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useFeatureReveal } from '@/lib/useFeatureReveal'

const INK         = '#1A1A1A'
const LABEL_COLOR = '#444444'
const FONT        = "'Instrument Sans', system-ui, sans-serif"

const LABEL     = 'MOVADO'
const HEADING   = ['The Renaissance Of', 'The Dress Watch']
const BODY      = 'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year'
const CTA_LABEL = 'DISCOVER'
const CTA_HREF  = '#featured'
const IMG       = '/news-dress-watch.png'

export function Features8Section() {
  const root = useRef<HTMLElement>(null)
  useFeatureReveal(root)

  return (
    <section
      id="features-8"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor:     'var(--color-surface)',
        display:             'grid',
        gridTemplateColumns: '45fr 55fr',
        alignItems:          'stretch',
        padding:             'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
        gap:                 'clamp(2rem, 5vw, 5rem)',
      }}
    >
      {/* ── Left column: square image ── */}
      <RevealImage
        src={IMG}
        alt="Movado dress watch on Esquire book"
        from="left"
        className="w-full"
        style={{ aspectRatio: '1 / 1' }}
      />

      {/* ── Right column: label + heading (top), body + CTA (bottom-right) ── */}
      <div className="flex flex-col">
        {/* Top block */}
        <div>
          <RevealText
            text={LABEL}
            as="p"
            split="words"
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(0.7rem, 0.85vw, 0.8rem)',
              fontWeight:    500,
              letterSpacing: '0.14em',
              color:         LABEL_COLOR,
              textTransform: 'uppercase',
              margin:        '0 0 1.1rem',
            }}
          />

          <h2 style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.9rem, 3.6vw, 3.2rem)',
            fontWeight:    500,
            lineHeight:    1.12,
            letterSpacing: '-0.01em',
            color:         INK,
            margin:        0,
          }}>
            {HEADING.map((line, i) => (
              <RevealText key={i} as="span" split="chars" text={line} style={{ display: 'block' }} />
            ))}
          </h2>
        </div>

        {/* Spacer */}
        <div style={{ flexGrow: 1, minHeight: 'clamp(2.5rem, 6vw, 6rem)' }} />

        {/* Bottom block */}
        <div
          className="flex flex-col"
          style={{ alignSelf: 'flex-end', maxWidth: 'clamp(15rem, 22vw, 22rem)' }}
        >
          <RevealText
            text={BODY}
            as="p"
            split="words"
            style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.9rem, 1.1vw, 1.1rem)',
              fontWeight: 500,
              lineHeight: 1.55,
              color:      INK,
              margin:     0,
            }}
          />

          <a
            data-rt-item
            href={CTA_HREF}
            className="btn-lux btn-lux--primary inline-flex items-center self-start"
            style={{
              marginTop:       'clamp(1.4rem, 2.4vw, 2rem)',
              backgroundColor: INK,
              color:           '#ffffff',
              padding:         '0.8rem 1.7rem',
              fontFamily:      FONT,
              fontSize:        'clamp(0.66rem, 0.78vw, 0.74rem)',
              fontWeight:      500,
              letterSpacing:   '0.14em',
            }}
          >
            <span>{CTA_LABEL}</span>
            <span className="btn-lux__reveal" aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
