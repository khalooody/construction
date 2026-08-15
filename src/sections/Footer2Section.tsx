import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FlipLink } from '@/components/FlipLink'

/**
 * Footer2Section
 * ─────────────────────────────────────────────────────────────────────
 * Light, full-height footer:
 *  • Top    — oversized heading.
 *  • Middle — large contact email, right-aligned.
 *  • Bottom — copyright (left) + nav links (right).
 *
 * Entrance mirrors FaqSection: words reveal with an opacity + blur stagger,
 * the divider line scales in from the left.
 *
 * Reusable: edit DATA to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const FONT  = "'Instrument Sans', system-ui, sans-serif"
const INK   = '#1A1A1A'
const MUTED  = '#9a9a9a'
const LINE   = 'rgba(0,0,0,0.12)'
const COPPER = '#b87a4d'   // navbar-style roll-in colour (legible on white)

const DATA = {
  heading:   'Let’s make something great together',
  email:     'hello@singer.com',
  copyright: '@2026 SINGER',
  links:     ['Events', 'Journal', 'Service', 'Contact'],
}

/** Renders text as individually animatable word spans (FaqSection pattern). */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span data-f2-word className="inline-block" style={{ willChange: 'opacity, filter' }}>
            {word}
          </span>
          {' '}
        </Fragment>
      ))}
    </>
  )
}

export function Footer2Section() {
  const root = useRef<HTMLElement>(null)

  // ── Entrance: FaqSection timeline (line → words) ─────────────────
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const words = q('[data-f2-word]')
      const lines = q('[data-f2-line]')
      const flips = q('.footer-flip')

      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(flips, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(lines, { opacity: 0, scaleX: 0, transformOrigin: 'left center' })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([words, flips], { opacity: 1, filter: 'blur(0px)' })
        gsap.set(lines, { opacity: 1, scaleX: 1 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })

      tl.to(lines, { opacity: 1, scaleX: 1, duration: 1.1, ease: 'power3.out' })
      tl.to(words, { opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.03 }, '-=0.8')
      tl.to(flips, { opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.04 }, '-=0.7')

    },
    { scope: root },
  )

  return (
    <section
      id="footer-2"
      ref={root}
      className="light-section flex w-full flex-col justify-between"
      style={{
        minHeight:       '90vh',
        backgroundColor: 'var(--color-surface)',
        color:           INK,
        padding:         'clamp(3rem, 7vw, 7rem) clamp(1.5rem, 5vw, 5rem) clamp(1.5rem, 3vw, 2.5rem)',
      }}
    >
      {/* Top — heading */}
      <h2
        style={{
          fontFamily:    FONT,
          fontSize:      'clamp(2.4rem, 6vw, 5.5rem)',
          fontWeight:    500,
          lineHeight:    1.08,
          letterSpacing: '-0.025em',
          color:         INK,
          margin:        0,
          maxWidth:      '16ch',
        }}
      >
        <Words text={DATA.heading} />
      </h2>

      {/* Middle — email, right-aligned */}
      <div style={{ textAlign: 'right' }}>
        <FlipLink
          label={DATA.email}
          href={`mailto:${DATA.email}`}
          rollColor={COPPER}
          className="footer-flip inline-block"
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.8rem, 4.5vw, 4rem)',
            fontWeight:    400,
            letterSpacing: '-0.02em',
            color:         INK,
          }}
        />
      </div>

      {/* Bottom — divider + bar */}
      <div>
        <span
          data-f2-line
          style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center', margin: '0 0 clamp(1.4rem, 2.5vw, 2rem)' }}
        />
        <div className="flex items-center justify-between" style={{ gap: '1.5rem', flexWrap: 'wrap' }}>
          <p style={{ fontFamily: FONT, fontSize: 'clamp(0.82rem, 1vw, 0.95rem)', color: MUTED, margin: 0 }}>
            <Words text={DATA.copyright} />
          </p>

          <nav className="flex items-center" style={{ gap: 'clamp(1.5rem, 3vw, 3rem)', flexWrap: 'wrap' }}>
            {DATA.links.map((link, i) => (
              <FlipLink
                key={i}
                label={link}
                href="#"
                rollColor={COPPER}
                className="footer-flip inline-block"
                style={{
                  fontFamily: FONT,
                  fontSize:   'clamp(0.9rem, 1.1vw, 1.05rem)',
                  color:      INK,
                  whiteSpace: 'nowrap',
                }}
              />
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
