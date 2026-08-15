import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

const INK   = '#1A1A1A'
const MUTED = '#c0c0c0'

// Headline split into colour runs; each word animates individually (CreditSection2 style).
const HEAD_RUNS: { words: string[]; color: string }[] = [
  { words: 'Forged in design, fuelled by vision, we reimagined icons'.split(' '), color: INK },
  { words: 'with soul,'.split(' '), color: MUTED },
  { words: 'beauty and precision,'.split(' '), color: INK },
  { words: 'this is the world of singer'.split(' '), color: MUTED },
]
const HEAD_WORDS = HEAD_RUNS.flatMap(run => run.words.map(w => ({ w, color: run.color })))

const SIDE_TEXT = 'Our team fosters an inclusive culture of craft collaboration, and creativity'

export function CreditSection4() {
  const root     = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const ctaRef   = useRef<HTMLAnchorElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = gsap.utils.selector(el)

      // ── Phase 1: pre-pin entrance — headline writes in letter-by-letter as it
      //    travels up through the viewport, finishing just before the section
      //    pins/covers. Triggered on the HEADLINE itself (not the centred inner
      //    wrapper) so the cascade is actually on-screen while it plays. ──
      const enterTl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: q('[data-c4-headline]')[0], start: 'top 85%', end: 'top 35%', scrub: 1 },
      })
      enterTl.from(q('[data-c4-char]'), { opacity: 0, x: -10, filter: 'blur(12px)', duration: 0.6, stagger: 0.012 }, 0)

      // ── Phase 2: pinned scroll — side copy reveals word-by-word, then the CTA. ──
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: innerRef.current, start: 'top top', end: '+=140%', pin: true, scrub: 1 },
      })
      tl.from(q('[data-c4-side-word]'), { opacity: 0, x: -14, filter: 'blur(10px)', duration: 0.7, stagger: 0.04 }, 0)
        .from(q('[data-c4-culture]'),   { opacity: 0, y: 12, duration: 0.45 }, 0.4)

      // CTA via ref — smooth sine fade, then a hold so it's actually seen before release.
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'sine.inOut' },
          0.7,
        )
      }
      tl.to({}, { duration: 0.5 })
    },
    { scope: root },
  )

  return (
    <section id="credit-4" ref={root} className="light-section w-full" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div
        ref={innerRef}
        className="flex w-full flex-col justify-center"
        style={{
          minHeight:     '100svh',
          paddingTop:    'clamp(4rem, 8vw, 7rem)',
          paddingBottom: 'clamp(3rem, 8vw, 6rem)',
          paddingLeft:   'clamp(1.5rem, 6vw, 90px)',
          paddingRight:  'clamp(1.5rem, 22vw, 320px)',
        }}
      >
        {/* ── Headline — per-word blur reveal, multi-colour ── */}
        <h2
          data-c4-headline
          style={{
            fontFamily:    "'Instrument Sans', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      'clamp(3rem, 6.5vw, 7rem)',
            lineHeight:    1.1,
            letterSpacing: '-0.02em',
            margin:        '0 0 30px 0',
            paddingRight:  '160px',
          }}
        >
          {HEAD_WORDS.map(({ w, color }, i) => (
            <Fragment key={i}>
              {/* word wrapper keeps letters from breaking mid-word across lines */}
              <span className="inline-block whitespace-nowrap" style={{ color }}>
                {[...w].map((ch, j) => (
                  <span
                    key={j}
                    data-c4-char
                    className="inline-block"
                    style={{ willChange: 'opacity, filter, transform' }}
                  >{ch}</span>
                ))}
              </span>
              {i < HEAD_WORDS.length - 1 ? ' ' : ''}
            </Fragment>
          ))}
        </h2>

        {/* ── Sub-content — below headline, pushed to the right ── */}
        <div
          className="flex flex-col items-start"
          style={{
            marginTop:   '50px',
            marginLeft:  'auto',
            marginRight: 'clamp(3rem, 8vw, 8rem)',
            width:       'clamp(220px, 26vw, 560px)',
          }}
        >
          <p
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontWeight:    400,
              fontSize:      'clamp(0.6rem, 0.75vw, 1.72rem)',
              letterSpacing: '0.1em',
              lineHeight:    1.75,
              color:         INK,
              textTransform: 'uppercase',
            }}
          >
            {SIDE_TEXT.split(' ').map((w, i, arr) => (
              <Fragment key={i}>
                <span data-c4-side-word className="inline-block" style={{ willChange: 'opacity, filter, transform' }}>{w}</span>
                {i < arr.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </p>

          <a
            href="#culture"
            data-c4-culture
            className="inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-60"
            style={{
              marginTop:     '1rem',
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontWeight:    500,
              fontSize:      'clamp(0.6rem, 0.75vw, 1.72rem)',
              letterSpacing: '0.12em',
              color:         INK,
              textTransform: 'uppercase',
            }}
          >
            Culture
            <span aria-hidden>→</span>
          </a>

          <a
            ref={ctaRef}
            href="#story"
            className="btn-lux btn-lux--primary inline-flex items-center"
            style={{
              marginTop:       '1.2rem',
              backgroundColor: INK,
              color:           '#ffffff',
              padding:         '0.75rem 1.6rem',
              fontSize:        'clamp(0.6rem, 0.75vw, 0.72rem)',
              letterSpacing:   '0.16em',
              fontWeight:      500,
              fontFamily:      "'Instrument Sans', system-ui, sans-serif",
              willChange:      'opacity, transform',
              visibility:      'visible',
            }}
          >
            <span>DISCOVER OUR STORY</span>
            <span className="btn-lux__reveal" aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
