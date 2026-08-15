import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { RevealText } from '@/components/RevealText'

/**
 * Features9Section — full-bleed background + overlaid text (bottom-left).
 * Text plays a smooth, word-by-word reveal — each word slides in from the left
 * while de-blurring — once the content block is 50px inside the viewport, and
 * reverses (back to blurred/left) when scrolling back up past it.
 * The background keeps its smooth scroll parallax and also drifts gently toward
 * the cursor with a slow hover zoom.
 */

const FONT = "'Instrument Sans', system-ui, sans-serif"

const LABEL     = 'MOVADO'
const HEADING   = ['The Renaissance Of', 'The Dress Watch']
const BODY      = 'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year'
const CTA_LABEL = 'DISCOVER'
const CTA_HREF  = '#featured'
const BG_IMG    = '/care-master-horologist.png'

export function Features9Section() {
  const root    = useRef<HTMLElement>(null)
  const bgRef   = useRef<HTMLImageElement>(null)
  const content = useRef<HTMLDivElement>(null)

  // ── Word-by-word reveal: slide in from the left + de-blur when the text block
  //    sits 50px inside the viewport; reverses on scroll-back. ──
  useGSAP(
    () => {
      const block = content.current
      if (!block) return
      const targets = block.querySelectorAll('[data-rt-word], [data-rt-item]')
      if (!targets.length) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(targets, { opacity: 1, x: 0, filter: 'blur(0px)' })
        return
      }

      gsap.from(targets, {
        opacity: 0,
        x: -28,
        filter: 'blur(12px)',
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: block,
          start: 'top bottom-=50', // fires once the block is 50px into the viewport
          // play on the way in, reverse (back to blurred/left) on scroll-back
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const el  = root.current
      const bg  = bgRef.current
      if (!el || !bg) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // The image fills the section, then gets a permanent zoom so it is always
      // larger than the viewport. The parallax (yPercent) and cursor drift (x/y)
      // only ever move it within that overscan, so no edge can show on any side.
      const BASE_SCALE  = 1.2  // ~10% overscan on every side at rest
      const HOVER_SCALE = 1.26 // a touch more on hover
      const PARALLAX    = 6    // ±6% vertical drift — well inside the 10% overscan
      const DRIFT_PX    = 18   // cursor follow, in px — also inside the overscan

      gsap.set(bg, { scale: BASE_SCALE })

      // Smooth scroll parallax (vertical), kept small so it stays covered.
      gsap.fromTo(
        bg,
        { yPercent: -PARALLAX },
        {
          yPercent: PARALLAX, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        },
      )

      // Cursor drift + slow hover zoom (zoom only crops inward — never exposes edges).
      const xTo = gsap.quickTo(bg, 'x',     { duration: 0.9, ease: 'power3.out' })
      const yTo = gsap.quickTo(bg, 'y',     { duration: 0.9, ease: 'power3.out' })
      const sTo = gsap.quickTo(bg, 'scale', { duration: 1.4, ease: 'power2.out' })

      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        xTo(((e.clientX - r.left) / r.width  - 0.5) * DRIFT_PX)
        yTo(((e.clientY - r.top)  / r.height - 0.5) * DRIFT_PX)
      }
      const onEnter = () => sTo(HOVER_SCALE)
      const onLeave = () => { sTo(BASE_SCALE); xTo(0); yTo(0) }

      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
      return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      }
    },
    { scope: root },
  )

  return (
    <section
      id="features-9"
      ref={root}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '600px' }}
    >
      {/* ── Background with smooth parallax ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src={BG_IMG}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full select-none object-cover object-center"
          style={{ willChange: 'transform' }}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* ── Darkening gradient for text legibility (stronger bottom-left) ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden
        style={{
          background:
            'linear-gradient(to top right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.35) 42%, rgba(0,0,0,0) 70%)',
        }}
      />

      {/* ── Content — bottom-left ── */}
      <div
        ref={content}
        className="absolute z-[2] flex flex-col"
        style={{
          left:     'clamp(1.5rem, 5vw, 5rem)',
          right:    'clamp(1.5rem, 5vw, 5rem)',
          bottom:   'clamp(2.5rem, 6vw, 6rem)',
          maxWidth: '56ch',
          color:    '#ffffff',
        }}
      >
        <RevealText
          text={LABEL}
          as="p"
          split="words"
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(0.7rem, 0.85vw, 0.8rem)',
            fontWeight:    500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color:         'rgba(255,255,255,0.85)',
            margin:        '0 0 1rem',
          }}
        />

        <h2 style={{
          fontFamily:    FONT,
          fontSize:      'clamp(1.9rem, 3.6vw, 3.2rem)',
          fontWeight:    500,
          lineHeight:    1.12,
          letterSpacing: '-0.01em',
          color:         '#ffffff',
          margin:        0,
          maxWidth:      '20ch',
        }}>
          {HEADING.map((line, i) => (
            <RevealText key={i} as="span" split="words" text={line} style={{ display: 'block' }} />
          ))}
        </h2>

        <RevealText
          text={BODY}
          as="p"
          split="words"
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.85rem, 1.05vw, 1.05rem)',
            fontWeight: 500,
            lineHeight: 1.55,
            color:      'rgba(255,255,255,0.9)',
            maxWidth:   '48ch',
            margin:     'clamp(1rem, 1.8vw, 1.5rem) 0 0',
          }}
        />

        <a
          data-rt-item
          href={CTA_HREF}
          className="inline-flex items-center self-start transition-colors duration-300"
          style={{
            marginTop:     'clamp(1.4rem, 2.4vw, 2rem)',
            border:        '1px solid rgba(255,255,255,0.8)',
            background:    'transparent',
            color:         '#ffffff',
            padding:       '0.8rem 1.9rem',
            fontFamily:    FONT,
            fontSize:      'clamp(0.66rem, 0.78vw, 0.74rem)',
            fontWeight:    500,
            letterSpacing: '0.14em',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.14)' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent' }}
        >
          {CTA_LABEL}
        </a>
      </div>
    </section>
  )
}
