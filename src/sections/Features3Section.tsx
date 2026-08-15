import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useFeatureReveal } from '@/lib/useFeatureReveal'

/**
 * Images:
 *  /features3-movement.png  — skeleton watch movement
 *  /blog2-img-1.png         — Watches & Wonders hall
 */
const INK       = '#1A1A1A'
const MUTED     = '#aaaaaa'
const SMALL_IMG = '/features3-movement.png'
const WIDE_IMG  = '/blog2-img-1.png'

const BODY_1 = 'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year Why vintage-inspired, ultra-thin profiles are dominating the.'
const BODY_2 = 'luxury market this year Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year Why vintage-inspired,'
const BODY_3 = 'ultra-thin profiles are dominating the luxury market this year Why vintage'

export function Features3Section() {
  const root = useRef<HTMLElement>(null)
  useFeatureReveal(root)

  return (
    <section
      id="features-3"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor:     'var(--color-surface)',
        display:             'grid',
        gridTemplateColumns: '40fr 60fr',
        padding:             'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
        gap:                 'clamp(2rem, 4vw, 4rem)',
        overflow:            'clip',
      }}
    >
      {/* ── Left column — label + offset square image ── */}
      <div className="flex flex-col">
        <RevealText
          text="For Sellers"
          as="p"
          split="words"
          style={{
            fontFamily:    "'Instrument Sans', system-ui, sans-serif",
            fontSize:      'clamp(0.78rem, 0.95vw, 0.9rem)',
            fontWeight:    500,
            color:         INK,
            letterSpacing: '0.02em',
          }}
        />

        <RevealImage
          src={SMALL_IMG}
          alt="Skeleton watch movement"
          from="left"
          style={{
            width:       'min(100%, clamp(220px, 22vw, 320px))',
            aspectRatio: '3 / 4',
            marginTop:   'clamp(4rem, 9vw, 9rem)',
            marginLeft:  'auto',
            marginRight: 'auto',
            position:    'sticky',
            top:         'clamp(4rem, 8vw, 7rem)',
          }}
        />
      </div>

      {/* ── Right column — headline, wide image, body, CTA ── */}
      <div className="flex flex-col">
        {/* Mixed-color headline */}
        <h2 style={{
          fontFamily:    "'Instrument Sans', system-ui, sans-serif",
          fontSize:      'clamp(2rem, 3.6vw, 3.4rem)',
          fontWeight:    400,
          lineHeight:    1.15,
          letterSpacing: '-0.01em',
          margin:        0,
        }}>
          <RevealText as="span" split="chars" text="The Renaissance" color={INK} style={{ textTransform: 'uppercase' }} />
          {' '}
          <RevealText as="span" split="chars" text="of the" color={INK} />
          {' '}
          <RevealText as="span" split="chars" text="Dress Watch" color={MUTED} />
        </h2>

        {/* Wide landscape image */}
        <RevealImage
          src={WIDE_IMG}
          alt="Watches and Wonders exhibition hall"
          from="right"
          className="w-full lg:max-w-[66%]"
          style={{ aspectRatio: '16 / 10', marginTop: 'clamp(1.5rem, 3vw, 2.5rem)' }}
        />

        {/* Body — 3 paragraphs */}
        <div style={{ marginTop: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
          <RevealText text={BODY_1} as="p" split="words" style={{
            fontFamily: "'Instrument Sans', system-ui, sans-serif",
            fontSize:   'clamp(0.95rem, 1.15vw, 1.15rem)',
            lineHeight: 1.8, color: INK, maxWidth: '72ch', margin: '0 0 1.6rem',
          }} />
          <RevealText text={BODY_2} as="p" split="words" style={{
            fontFamily: "'Instrument Sans', system-ui, sans-serif",
            fontSize:   'clamp(0.95rem, 1.15vw, 1.15rem)',
            lineHeight: 1.8, color: INK, maxWidth: '72ch', margin: '0 0 1.6rem',
          }} />
          <RevealText text={BODY_3} as="p" split="words" style={{
            fontFamily: "'Instrument Sans', system-ui, sans-serif",
            fontSize:   'clamp(0.95rem, 1.15vw, 1.15rem)',
            lineHeight: 1.8, color: INK, maxWidth: '72ch', margin: 0,
          }} />
        </div>

        {/* CTA */}
        <a
          href="#featured"
          data-rt-item
          className="btn-lux btn-lux--primary inline-flex items-center self-start"
          style={{
            marginTop:       'clamp(2rem, 3vw, 2.6rem)',
            backgroundColor: INK,
            color:           '#ffffff',
            padding:         '0.8rem 1.7rem',
            fontSize:        'clamp(0.66rem, 0.78vw, 0.74rem)',
            letterSpacing:   '0.16em',
            fontWeight:      500,
            fontFamily:      "'Instrument Sans', system-ui, sans-serif",
          }}
        >
          <span>DISCOVER</span>
          <span className="btn-lux__reveal" aria-hidden>→</span>
        </a>
      </div>
    </section>
  )
}
