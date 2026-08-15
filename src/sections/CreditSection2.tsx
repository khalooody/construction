import { Fragment, useRef } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { gsap, useGSAP } from '@/lib/register-gsap'

const ORANGE = '#C47B3A'
const INK    = '#1A1A1A'

/** Split a string into per-word spans that the scroll timeline can stagger. */
function Words({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            data-c2-word
            className="inline-block"
            style={{ willChange: 'opacity, filter, transform' }}
          >{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  )
}

export function CreditSection2() {
  const root     = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const ctaRef   = useRef<HTMLAnchorElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = gsap.utils.selector(el)

      // ── Phase 1: pre-pin entrance ──────────────────────────────────────────
      // Starts the moment the section's top edge crosses the bottom of the
      // viewport; completes right as the section reaches the top and pins.
      // Logo blur-dissolves in, tagline fades up — so there's always something
      // visible while the user scrolls the section into view.
      const enterTl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: innerRef.current,
          start: 'top bottom',   // section enters the viewport
          end:   'top top',      // section reaches viewport top → pin fires
          scrub: 1,
        },
      })
      enterTl
        .from(q('[data-c2-logo]'),    { autoAlpha: 0, filter: 'blur(22px)', duration: 0.5 }, 0)
        .from(q('[data-c2-tagline]'), { autoAlpha: 0, y: 12, duration: 0.4 }, 0.4)

      // ── Phase 2: pinned scroll ─────────────────────────────────────────────
      // Section locks in place; headline words blur-reveal one-by-one, then CTA.
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: innerRef.current,
          start: 'top top',
          end:   '+=140%',
          pin:   true,
          scrub: 1,
        },
      })
      // Words reveal first (finish ~0.93 of the timeline's working span).
      tl.from(q('[data-c2-word]'), { opacity: 0, x: -14, filter: 'blur(10px)', duration: 0.7, stagger: 0.012 }, 0)
      // CTA via ref — avoids attribute-selector ambiguity entirely.
      // Starts as the words land and finishes with room to spare before the pin ends.
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'sine.inOut' },
          0.7,
        )
      }
      // Hold: keep the fully-revealed state pinned a beat so the CTA is actually
      // seen on screen before the section unpins and scrolls away.
      tl.to({}, { duration: 0.5 })
    },
    { scope: root },
  )

  return (
    <section
      id="credit-2"
      ref={root}
      className="light-section w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      {/* Pinnable full-screen inner wrapper */}
      <div
        ref={innerRef}
        className="flex w-full items-center justify-center px-6"
        style={{ minHeight: '100svh' }}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

          {/* Logo — dark on white, blur-dissolves on scroll */}
          <div data-c2-logo style={{ willChange: 'opacity, filter' }}>
            <BrandLogo
              className="h-10 w-auto md:h-12"
              style={{ filter: 'brightness(0)' }}
            />
          </div>

          {/* Copper tagline */}
          <p
            data-c2-tagline
            style={{
              marginTop:     '1.1rem',
              color:         ORANGE,
              fontSize:      'clamp(0.75rem, 1.1vw, 0.9rem)',
              letterSpacing: '0.03em',
              fontWeight:    400,
              willChange:    'opacity, transform',
            }}
          >
            Welcome To World Of Singer
          </p>

          {/* Headline — per-word blur reveal */}
          <h2
            className="text-center text-pretty"
            style={{
              marginTop:     'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontWeight:    400,
              fontSize:      'clamp(2rem, 4.5vw, 2.6rem)',
              lineHeight:    1.25,
              color:         INK,
              letterSpacing: '0.01em',
              maxWidth:      '820px',
            }}
          >
            <Words text="Forged in Design, Fuelled by Vision, We Reimagined Icons with Soul, Beauty and Precision, This is the World of Singer" />
          </h2>

          {/* CTA */}
          <a
            ref={ctaRef}
            href="#story"
            className="btn-lux btn-lux--primary inline-flex items-center"
            style={{
              marginTop:       'clamp(2rem, 3vw, 2.6rem)',
              backgroundColor: INK,
              color:           '#ffffff',
              padding:         '0.8rem 1.8rem',
              fontSize:        'clamp(0.6rem, 0.8vw, 0.68rem)',
              letterSpacing:   '0.18em',
              fontWeight:      500,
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
