import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Content6Section
 * ─────────────────────────────────────────────────────────────────────
 * Same interleaved two-tone headline as Content5, but in a narrower
 * container with smaller type. Dark and muted phrases are interleaved via
 * the SEGMENTS array (each segment flagged muted or not).
 *
 * Animation: same blog motion (words slide in from the left + de-blur,
 * scrubbed to scroll so it REVERSES on scroll-back), but with a reveal window
 * (`top 85%` → `top 60%`) that completes even when this is the LAST section on
 * the page — where `useBlogReveal`'s `top 45%` end can't be scrolled to, which
 * would leave the headline stuck mid-blur.
 *
 * Reusable: edit SEGMENTS to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const FONT  = "'Instrument Sans', system-ui, sans-serif"
const INK   = '#1A1A1A'
const MUTED = '#bdbdbd'

/** Headline phrases — toggle `muted` to grey out a phrase. */
const SEGMENTS: Array<{ text: string; muted?: boolean }> = [
  { text: 'Forged in design, fuelled by vision, we reimagined icons' },
  { text: 'with soul,', muted: true },
  { text: 'beauty and precision,' },
  { text: 'this is the world of singer', muted: true },
]

/**
 * Renders text as individually animatable word spans tagged `data-rt-word`,
 * which `useBlogReveal` slides in from the left + de-blurs (scrubbed/reversible).
 * Trailing space kept OUTSIDE the inline-block span so it isn't trimmed.
 */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span
            data-rt-word
            className="inline-block"
            style={{ willChange: 'opacity, filter, transform' }}
          >
            {word}
          </span>
          {' '}
        </Fragment>
      ))}
    </>
  )
}

export function Content6Section() {
  const root = useRef<HTMLElement>(null)

  // ── Scroll reveal: word-by-word left slide + de-blur, scrubbed ────
  // Reversible (scrub), with a window that completes even as the last section.
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const words = gsap.utils.toArray<HTMLElement>('[data-rt-word]', el)
      if (!words.length) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(words, { opacity: 1, x: 0, filter: 'blur(0px)' })
        return
      }

      gsap.from(words, {
        opacity: 0, x: -24, filter: 'blur(8px)',
        duration: 0.5, stagger: 0.02, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 60%', scrub: 1 },
      })
    },
    { scope: root },
  )

  return (
    <section
      id="content-6"
      ref={root}
      className="light-section w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: '1400px',
          padding:  'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 4rem)',
        }}
      >
        <h2
          data-reveal
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.4rem, 2.4vw, 2.2rem)',
            fontWeight:    500,
            lineHeight:    1.25,
            letterSpacing: '-0.015em',
            color:         INK,
            margin:        '0 auto',
            maxWidth:      '40ch',
            textAlign:     'center',
          }}
        >
          {SEGMENTS.map((seg, i) => (
            <Fragment key={i}>
              {seg.muted ? (
                <span style={{ color: MUTED }}>
                  <Words text={seg.text} />
                </span>
              ) : (
                <Words text={seg.text} />
              )}
            </Fragment>
          ))}
        </h2>
      </div>
    </section>
  )
}
