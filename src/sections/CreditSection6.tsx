import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Place images at:
 *  public/credit-6-img-1.webp  — top, left-of-centre small
 *  public/credit-6-img-2.png  — left large
 *  public/credit-6-img-3.jpg  — right large
 *  public/credit-6-img-4.jpg  — lower-centre small
 */

const INK = '#1A1A1A'

const IMGS = {
  topLeft:     '/credit-6-img-1.webp',
  leftLarge:   '/credit-6-img-2.png',
  rightLarge:  '/credit-6-img-3.jpg',
  bottomRight: '/credit-6-img-4.jpg',
}

const HEAD_LINES = ['Hard To Find,', 'Hard To Leave']
const BODY_TEXT  =
  'Forged in Design, Fuelled by Vision, We Reimagined Icons with Soul, Beauty and Precision, This is the World of Singer'

export function CreditSection6() {
  const root     = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const ctaRef   = useRef<HTMLAnchorElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = gsap.utils.selector(el)

      // ── Phase 1: pre-pin entrance — the scattered images fly up from the
      //    bottom AS the section scrolls into view, filling the space while it
      //    enters. Completes right as the section reaches the top. ──
      const enterTl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: innerRef.current, start: 'top bottom', end: 'top top', scrub: 1 },
      })
      enterTl.from(q('[data-c6-img]'), {
        yPercent: 180,
        autoAlpha: 0,
        scale: 0.9,
        rotation: () => gsap.utils.random(-7, 7),
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
      }, 0)

      // ── Phase 2: pinned — once the section covers the screen it fixes, then
      //    the text writes in letter-by-letter; the pin releases as soon as the
      //    reveal is over. ──
      const revealTl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: innerRef.current, start: 'top top', end: '+=130%', pin: true, scrub: 1 },
      })
      revealTl
        .from(q('[data-c6-char]'),     { opacity: 0, x: -10, filter: 'blur(12px)', duration: 0.6, stagger: 0.012 }, 0)
        .from(q('[data-c6-bodyword]'), { opacity: 0, y: 10, filter: 'blur(8px)', duration: 0.5, stagger: 0.03 }, 0.4)
      if (ctaRef.current) {
        revealTl.fromTo(ctaRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: 'sine.inOut' }, 0.8)
      }
    },
    { scope: root },
  )

  return (
    <section
      id="credit-6"
      ref={root}
      className="light-section relative w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      {/* Pinned full-screen stage */}
      <div
        ref={innerRef}
        className="relative w-full overflow-hidden"
        style={{ height: '100svh' }}
      >

        {/* ── Top, left-of-centre small ── */}
        <div
          data-c6-img
          className="absolute z-[1] overflow-hidden"
          style={{ top: '13%', left: '27%', width: 'clamp(90px, 12vw, 150px)', aspectRatio: '1 / 1.2', willChange: 'transform' }}
        >
          <img src={IMGS.topLeft} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </div>

        {/* ── Left large ── */}
        <div
          data-c6-img
          className="absolute z-[1] overflow-hidden"
          style={{ top: '38%', left: '14%', width: 'clamp(150px, 20vw, 280px)', aspectRatio: '1 / 1.35', willChange: 'transform' }}
        >
          <img src={IMGS.leftLarge} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </div>

        {/* ── Right large ── */}
        <div
          data-c6-img
          className="absolute z-[1] overflow-hidden"
          style={{ top: '15%', right: '12%', width: 'clamp(150px, 21vw, 300px)', aspectRatio: '1 / 1.45', willChange: 'transform' }}
        >
          <img src={IMGS.rightLarge} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </div>

        {/* ── Lower-centre small ── */}
        <div
          data-c6-img
          className="absolute z-[1] overflow-hidden"
          style={{ bottom: '8%', left: '58%', width: 'clamp(100px, 12vw, 150px)', aspectRatio: '1 / 1.3', willChange: 'transform' }}
        >
          <img src={IMGS.bottomRight} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </div>

        {/* ── Centre text block ── */}
        <div
          data-c6-text
          className="absolute left-1/2 top-1/2 z-10 flex flex-col items-center text-center"
          style={{ transform: 'translate(-50%, -50%)', width: 'clamp(260px, 30vw, 420px)' }}
        >
          <h2
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontWeight:    400,
              fontSize:      'clamp(1.8rem, 3.2vw, 3rem)',
              lineHeight:    1.2,
              letterSpacing: '-0.01em',
              color:         INK,
              margin:        0,
            }}
          >
            {HEAD_LINES.map((line, li) => (
              <span key={li} className="block">
                {line.split(' ').map((w, wi, arr) => (
                  <Fragment key={wi}>
                    <span className="inline-block whitespace-nowrap">
                      {[...w].map((ch, ci) => (
                        <span
                          key={ci}
                          data-c6-char
                          className="inline-block"
                          style={{ willChange: 'opacity, filter, transform' }}
                        >{ch}</span>
                      ))}
                    </span>
                    {wi < arr.length - 1 ? ' ' : ''}
                  </Fragment>
                ))}
              </span>
            ))}
          </h2>

          <p
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontWeight:    400,
              fontSize:      'clamp(0.7rem, 0.9vw, 0.9rem)',
              lineHeight:    1.7,
              color:         'rgba(17,17,17,0.65)',
              marginTop:     '1.1rem',
              letterSpacing: '0.01em',
            }}
          >
            {BODY_TEXT.split(' ').map((w, i, arr) => (
              <Fragment key={i}>
                <span data-c6-bodyword className="inline-block" style={{ willChange: 'opacity, filter, transform' }}>{w}</span>
                {i < arr.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </p>

          <a
            ref={ctaRef}
            href="#story"
            className="btn-lux btn-lux--primary inline-flex items-center"
            style={{
              marginTop:       '1.6rem',
              backgroundColor: INK,
              color:           '#ffffff',
              padding:         '0.75rem 1.8rem',
              fontSize:        '0.72rem',
              letterSpacing:   '0.16em',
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
