import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Place section image at: public/credit-section-3-img.png
 */
const SECTION_IMG = '/credit-section-3-img.png'

const INK   = '#1A1A1A'
const MUTED = '#b0b0b0'

// ── clip-path keyframes that drive both the bottom-reveal and the grow ──
// inset(top right bottom left round radius). The full-bleed image is always
// 100vw × 100svh; the clip is the only thing that animates.
const HIDDEN = 'inset(84% 14% 16% 14% round 10px)' // zero-height band at the box's bottom edge
const BOX    = 'inset(16% 14% 16% 14% round 10px)' // centred "shape" — the contained image
const FULL   = 'inset(0% 0% 0% 0% round 0px)'      // covers the screen

/** Per-word blur-reveal spans (CreditSection2 style). */
function Words({ text, color }: { text: string; color: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            data-c3-word
            className="inline-block"
            style={{ color, willChange: 'opacity, filter, transform' }}
          >{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  )
}

export function CreditSection3() {
  const root       = useRef<HTMLElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q  = gsap.utils.selector(el)
      const mm = gsap.matchMedia()

      // ── Text: per-word blur reveal (CreditSection2 style), scrubbed to scroll ──
      const textTl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: q('[data-c3-text]')[0], start: 'top 82%', end: 'top 42%', scrub: 1 },
      })
      textTl
        .from(q('[data-c3-label]'), { opacity: 0, x: -16, duration: 0.5 }, 0)
        .from(q('[data-c3-word]'),  { opacity: 0, x: -14, filter: 'blur(10px)', duration: 0.7, stagger: 0.02 }, 0.15)

      const stage = q('[data-c3-stage]')[0]
      const wrap  = imgWrapRef.current

      // ── Desktop: reveal-from-bottom → pin → grow to cover screen → release ──
      mm.add('(min-width: 768px)', () => {
        if (!wrap) return
        gsap.set(wrap, { clipPath: HIDDEN, webkitClipPath: HIDDEN })

        // Phase 2 — image reveals from the bottom as the stage scrolls in (pre-pin).
        gsap.fromTo(
          wrap,
          { clipPath: HIDDEN, webkitClipPath: HIDDEN },
          {
            clipPath: BOX, webkitClipPath: BOX, ease: 'power2.out',
            scrollTrigger: { trigger: stage, start: 'top bottom', end: 'top top', scrub: 1 },
          },
        )

        // Phase 3 — the shape is in place: pin the stage and grow the image to
        // cover the screen; phase 4 (release) happens automatically at end.
        gsap.fromTo(
          wrap,
          { clipPath: BOX, webkitClipPath: BOX },
          {
            clipPath: FULL, webkitClipPath: FULL, ease: 'none',
            scrollTrigger: { trigger: stage, start: 'top top', end: '+=120%', pin: true, scrub: 1 },
          },
        )
      })

      // ── Mobile: no pin — image simply reveals from the bottom to full-bleed. ──
      mm.add('(max-width: 767px)', () => {
        if (!wrap) return
        gsap.set(wrap, { clipPath: HIDDEN, webkitClipPath: HIDDEN })
        gsap.fromTo(
          wrap,
          { clipPath: HIDDEN, webkitClipPath: HIDDEN },
          {
            clipPath: FULL, webkitClipPath: FULL, ease: 'power2.out',
            scrollTrigger: { trigger: stage, start: 'top 85%', end: 'top 25%', scrub: 1 },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="credit-3"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      {/* ── Text block — label (left) + dual-color headline (right) ── */}
      <div
        data-c3-text
        style={{ padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem) clamp(2.5rem, 5vw, 4rem)' }}
      >
        <div
          className="mx-auto grid w-full max-w-[1400px]"
          style={{ gridTemplateColumns: '1fr 1.7fr', gap: 'clamp(1.5rem, 4vw, 3rem)', alignItems: 'start' }}
        >
          {/* Left — small label */}
          <p
            data-c3-label
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontSize:      'clamp(0.75rem, 0.9vw, 0.85rem)',
              fontWeight:    400,
              color:         INK,
              letterSpacing: '0.02em',
              paddingTop:    '0.25rem',
            }}
          >
            Why Aureum
          </p>

          {/* Right — dual-color headline, per-word reveal */}
          <h2
            data-c3-headline
            style={{
              fontFamily:    "'Instrument Sans', system-ui, sans-serif",
              fontWeight:    500,
              fontSize:      'clamp(1.7rem, 3.5vw, 2.6rem)',
              lineHeight:    1.22,
              letterSpacing: '-0.01em',
              margin:        0,
            }}
          >
            <Words text="Forged in Design, Fuelled by Vision, We Reimagined Icons" color={INK} />
            {' '}
            <Words text="with Soul, Beauty and Precision, This is the World of Singer" color={MUTED} />
          </h2>
        </div>
      </div>

      {/* ── Stage — full-bleed, full viewport height; the image is pinned and
          grows here. Full width (no padding) so "cover the screen" is exact. ── */}
      <div
        data-c3-stage
        style={{ position: 'relative', width: '100%', height: '100svh', overflow: 'hidden' }}
      >
        <div
          ref={imgWrapRef}
          style={{
            position:       'absolute',
            inset:          0,
            clipPath:       BOX,
            WebkitClipPath: BOX,
            willChange:     'clip-path',
          }}
        >
          <img
            src={SECTION_IMG}
            alt="Aureum — cityscape view"
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
