import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useFeatureReveal } from '@/lib/useFeatureReveal'

const INK   = '#1A1A1A'
const AMBER = '#C47B3A'
const IMG   = '/news-dress-watch.png'

export function Features1Section() {
  const root = useRef<HTMLElement>(null)
  useFeatureReveal(root)

  return (
    <section
      id="features-1"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        display:          'grid',
        gridTemplateColumns: '42fr 58fr',
      }}
    >
      {/* ── Left — text ── */}
      <div
        className="flex flex-col"
        style={{
          padding:   'clamp(3rem, 7vw, 7rem) clamp(1.5rem, 5vw, 5rem) clamp(1.5rem, 3vw, 3rem)',
          position:  'relative',
        }}
      >
        {/* Top block */}
        <div>
          <RevealText
            text="Movado"
            as="p"
            split="words"
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontSize:      'clamp(0.65rem, 0.8vw, 0.75rem)',
              letterSpacing: '0.18em',
              fontWeight:    500,
              color:         AMBER,
              textTransform: 'uppercase',
              marginBottom:  '1.1rem',
            }}
          />

          <RevealText
            text="The Renaissance Of The Dress Watch"
            as="h2"
            split="chars"
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontSize:      'clamp(1.8rem, 3.2vw, 3.2rem)',
              fontWeight:    500,
              lineHeight:    1.2,
              letterSpacing: '-0.01em',
              color:         INK,
              margin:        '0 0 1.8rem',
            }}
          />

          <a
            href="#featured"
            data-rt-item
            className="btn-lux btn-lux--primary inline-flex items-center"
            style={{
              backgroundColor: INK,
              color:           '#ffffff',
              padding:         '0.6rem 1.3rem',
              fontSize:        'clamp(0.6rem, 0.75vw, 0.7rem)',
              letterSpacing:   '0.16em',
              fontWeight:      500,
              fontFamily:      "'Instrument Sans', system-ui, sans-serif",
            }}
          >
            <span>DISCOVER</span>
            <span className="btn-lux__reveal" aria-hidden>→</span>
          </a>
        </div>

        {/* Spacer */}
        <div style={{ flexGrow: 1 }} />

        {/* Bottom — description */}
        <RevealText
          text="Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year"
          as="p"
          split="words"
          style={{
            fontFamily:    "'Instrument Sans', system-ui, sans-serif",
            fontSize:      'clamp(0.78rem, 1vw, 1.92rem)',
            lineHeight:    1.7,
            color:         '#1A1A1A',
            maxWidth:      '32ch',
          }}
        />
      </div>

      {/* ── Right — image with rounded card ── */}
      <div
        className="flex items-end justify-center"
        style={{ padding: 'clamp(1.5rem, 3vw, 3rem) clamp(1.5rem, 3vw, 3rem) clamp(1.5rem, 3vw, 3rem) 0' }}
      >
        <RevealImage
          src={IMG}
          alt="Movado dress watch on Esquire book"
          from="right"
          className="w-full"
          style={{ aspectRatio: '1 / 1' }}
        />
      </div>
    </section>
  )
}
