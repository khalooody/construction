import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Features6Section — "Real Estate, Rewired" / Steps
 * ─────────────────────────────────────────────────────────────────────
 * Full-screen, scroll-pinned reveal:
 *  • As the section scrolls up to cover the viewport, the heading
 *    "Real Estate, Rewired." reveals letter-by-letter (scrubbed).
 *  • Once it covers the screen the section PINS; continued scrolling then
 *    reveals the CTA + Steps word-by-word until everything is in.
 *  • When the text is fully revealed the pin releases.
 *  • Mobile / reduced-motion: no pin — a simple scrubbed reveal.
 */

const INK   = '#1A1A1A'
const MUTED = '#a6a6a6'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

const HEADING_TOP = 'Real Estate,'
const HEADING_BOT = 'Rewired.'
const CTA_LABEL   = 'Start Your Search'
const CTA_HREF    = '#featured'
const STEPS_LABEL = 'Steps:'

type Step = { n: string; title: string; body: string }

const STEPS: Step[] = [
  { n: '01', title: 'Talk to a Real Human.', body: 'We match you with an expert who actually listens' },
  { n: '02', title: 'Get Clarity.',          body: 'We define what you really need, not just what’s available.' },
  { n: '03', title: 'Move Forward.',         body: 'We find what fits – and make it happen.' },
]

export function Features6Section() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const chars = q('[data-rt-char]')   // heading letters
      const words = q('[data-rt-word]')   // steps label, numbers, titles, bodies
      const items = q('[data-rt-item]')   // CTA button

      // Reduced motion — everything visible, no scroll effects.
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([...chars, ...words, ...items], { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' })
        return
      }

      // Hidden starting state for all animated text.
      gsap.set(chars, { opacity: 0, x: -10, filter: 'blur(10px)' })
      gsap.set(words, { opacity: 0, y: 14, filter: 'blur(8px)' })
      gsap.set(items, { opacity: 0, y: 16, filter: 'blur(8px)' })

      const mm = gsap.matchMedia()

      // ── Desktop: heading reveals on the way in, then pin + reveal steps ──
      mm.add('(min-width: 1024px)', () => {
        // Phase A — heading reveals letter-by-letter as the section rises to
        // fully cover the screen (scrubbed, so it reverses on scroll-back).
        gsap.to(chars, {
          opacity: 1, x: 0, filter: 'blur(0px)',
          stagger: 0.012, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top top', scrub: 1 },
        })

        // Phase B — section is covering the screen: pin it, then reveal the CTA
        // and the Steps word-by-word; the pin releases once everything is in.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger:             el,
            start:               'top top',
            end:                 () => '+=' + window.innerHeight,
            pin:                 true,
            scrub:               1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(items, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out' }, 0)
        tl.to(words, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.02, ease: 'power2.out' }, 0.1)
      })

      // ── Mobile / smaller screens: no pin — a single scrubbed reveal ──
      mm.add('(max-width: 1023px)', () => {
        gsap.to([...chars, ...words, ...items], {
          opacity: 1, x: 0, y: 0, filter: 'blur(0px)',
          stagger: 0.01, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 35%', scrub: 1 },
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="features-6"
      ref={root}
      className="light-section w-full overflow-hidden flex items-center"
      style={{
        backgroundColor: '#f5f5f5',
        minHeight:       '100svh',
        padding:         'clamp(4rem, 9vw, 9rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="grid grid-cols-1 lg:grid-cols-[42fr_58fr] items-start w-full"
        style={{ gap: 'clamp(2.5rem, 6vw, 6rem)' }}
      >

        {/* ── Left column: heading + CTA ── */}
        <div className="flex flex-col">
          <h2 style={{
            fontFamily:    FONT,
            fontSize:      'clamp(2.4rem, 4.6vw, 4rem)',
            fontWeight:    500,
            lineHeight:    1.08,
            letterSpacing: '-0.02em',
            margin:        0,
          }}>
            <RevealText as="span" split="chars" text={HEADING_TOP} color={INK} style={{ display: 'block' }} />
            <RevealText as="span" split="chars" text={HEADING_BOT} color={MUTED} style={{ display: 'block' }} />
          </h2>

          <a
            data-rt-item
            href={CTA_HREF}
            className="inline-flex items-center self-start transition-opacity duration-300 hover:opacity-80"
            style={{
              marginTop:       'clamp(1.8rem, 3vw, 2.6rem)',
              backgroundColor: INK,
              color:           '#ffffff',
              padding:         '0.95rem 1.5rem',
              gap:             '0.9rem',
              fontFamily:      FONT,
              fontSize:        'clamp(0.78rem, 0.95vw, 0.9rem)',
              fontWeight:      500,
              letterSpacing:   '0.01em',
            }}
          >
            {CTA_LABEL}
            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" aria-hidden>
              <path d="M0 0L11 6.5L0 13V0Z" fill="currentColor" />
            </svg>
          </a>
        </div>

        {/* ── Right column: steps list ── */}
        <div className="flex flex-col">
          <RevealText
            text={STEPS_LABEL}
            as="p"
            split="words"
            style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.95rem, 1.1vw, 1.15rem)',
              fontWeight: 400,
              color:      INK,
              margin:     '0 0 clamp(1.2rem, 2.4vw, 2rem)',
            }}
          />

          {STEPS.map((step, i) => (
            <div
              key={step.n}
              style={{
                display:             'grid',
                gridTemplateColumns: 'auto 1fr',
                gap:                 'clamp(1.5rem, 4vw, 4.5rem)',
                alignItems:          'center',
                padding:             'clamp(1.3rem, 2.4vw, 2rem) 0',
                borderTop:           '1px solid rgba(0,0,0,0.1)',
                borderBottom:        i === STEPS.length - 1 ? '1px solid rgba(0,0,0,0.1)' : 'none',
              }}
            >
              {/* Number */}
              <RevealText
                text={step.n}
                as="span"
                split="words"
                color={MUTED}
                style={{
                  fontFamily:    FONT,
                  fontSize:      'clamp(0.7rem, 0.85vw, 0.8rem)',
                  letterSpacing: '0.05em',
                }}
              />

              {/* Title (ink) + body (muted) flowing together */}
              <p style={{
                fontFamily: FONT,
                fontSize:   'clamp(1.15rem, 1.7vw, 1.7rem)',
                fontWeight: 400,
                lineHeight: 1.32,
                margin:     0,
              }}>
                <RevealText as="span" split="words" text={step.title} color={INK} style={{ fontWeight: 500 }} />
                {' '}
                <RevealText as="span" split="words" text={step.body} color={MUTED} />
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
