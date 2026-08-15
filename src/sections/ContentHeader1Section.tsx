import { useRef, useEffect } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * ContentHeader1Section
 * ─────────────────────────────────────────────────────────────────────
 * Two-zone layout:
 *  • Top  — full-width image hero with text overlay (reuses blog2-img-1.png).
 *            Background tracks the cursor with a subtle lerped parallax.
 *  • Bottom — light article content area.
 *
 * Text animation: same word-by-word opacity + blur reveal as FaqSection.
 * ─────────────────────────────────────────────────────────────────────
 */

const BG_IMAGE = '/blog2-img-1.png'

const FONT = "'Instrument Sans', system-ui, sans-serif"
const INK  = '#1A1A1A'

const DATA = {
  heroTitle:      'How To Build A Premium Website That Build A Trust',
  articleTitle:   'Adobe Completes Semrush Acquisition',
  articleBody:    'Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi.',
  secondaryTitle: 'Secondary Subject',
  secondaryBody:  'Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi.',
}

/** Renders text as individually animatable word spans. */
function Words({ text, attr }: { text: string; attr: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => {
        const props: Record<string, string> = { [attr]: '' }
        return (
          <span
            key={i}
            {...props}
            className="inline-block"
            style={{ willChange: 'opacity, filter' }}
          >
            {word}{' '}
          </span>
        )
      })}
    </>
  )
}

export function ContentHeader1Section() {
  const root    = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const bgRef   = useRef<HTMLDivElement>(null)

  // ── Mouse parallax on the hero image ──────────────────────────────
  useEffect(() => {
    const hero = heroRef.current
    const bg   = bgRef.current
    if (!hero || !bg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let tx = 0, ty = 0   // mouse target (normalised −1 → 1)
    let cx = 0, cy = 0   // current (lerped)

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect()
      tx = ((e.clientX - r.left)  / r.width  - 0.5) * 2
      ty = ((e.clientY - r.top)   / r.height - 0.5) * 2
    }
    const onLeave = () => { tx = 0; ty = 0 }

    const tick = () => {
      cx += (tx - cx) * 0.055   // slow lerp → silky ease
      cy += (ty - cy) * 0.055
      // max shift: ±22px horizontal, ±13px vertical
      gsap.set(bg, { x: cx * 22, y: cy * 13 })
      raf = requestAnimationFrame(tick)
    }

    hero.addEventListener('mousemove', onMove)
    hero.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  // ── Scroll-reveal: word-by-word opacity + blur (FAQ pattern) ──────
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const heroWords      = q('[data-ch1-hero]')
      const articleTitle   = q('[data-ch1-article-title]')
      const articleBody    = q('[data-ch1-article-body]')
      const secondaryTitle = q('[data-ch1-secondary-title]')
      const secondaryBody  = q('[data-ch1-secondary-body]')
      // Initial hidden state — mirrors FaqSection exactly
      gsap.set([heroWords, articleTitle, articleBody, secondaryTitle, secondaryBody],
        { opacity: 0, filter: 'blur(12px)' })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([heroWords, articleTitle, articleBody, secondaryTitle, secondaryBody],
          { opacity: 1, filter: 'blur(0px)' })
        return
      }

      // ── Hero band: triggered by the section entering the viewport ──
      gsap.to(heroWords, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power3.out', stagger: 0.038,
        scrollTrigger: { trigger: heroRef.current, start: 'top 80%', once: true },
      })

      // ── Article content: triggered by the content block ──
      const contentBlock = q('[data-ch1-content]')[0]
      const tl = gsap.timeline({
        scrollTrigger: { trigger: contentBlock, start: 'top 78%', once: true },
      })

      tl.to(articleTitle, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power3.out', stagger: 0.04,
      }, '-=0.85')
      tl.to(articleBody, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.7, ease: 'power3.out', stagger: 0.022,
      }, '-=0.55')
      tl.to(secondaryTitle, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.8, ease: 'power3.out', stagger: 0.04,
      }, '-=0.35')
      tl.to(secondaryBody, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.7, ease: 'power3.out', stagger: 0.022,
      }, '-=0.45')

    },
    { scope: root },
  )

  return (
    <section
      id="content-header-1"
      ref={root}
      className="light-section w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      {/* ══════════════════════════════════════════════════════════════
          Hero image band
      ══════════════════════════════════════════════════════════════ */}
      <div
        ref={heroRef}
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: '16 / 7', minHeight: '240px', maxHeight: '540px' }}
      >
        {/* Background — oversized so parallax shift never exposes edges */}
        <div
          ref={bgRef}
          className="absolute will-change-transform"
          style={{ inset: '-4%' }}
        >
          <img
            src={BG_IMAGE}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Directional scrim: dense on the left where text sits */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              'linear-gradient(to right, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.08) 100%)',
          }}
        />

        {/* Hero headline */}
        <div
          className="absolute z-10"
          style={{
            left:     '50%',
            top:      '50%',
            maxWidth: 'clamp(260px, 52%, 640px)',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(1.45rem, 3.2vw, 3.1rem)',
              fontWeight:    500,
              lineHeight:    1.15,
              letterSpacing: '-0.01em',
              color:         '#ffffff',
              margin:        0,
            }}
          >
            <Words text={DATA.heroTitle} attr="data-ch1-hero" />
          </h2>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          Article content
      ══════════════════════════════════════════════════════════════ */}
      <div
        data-ch1-content
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding:  'clamp(2.5rem, 5.5vw, 5rem) clamp(1.5rem, 5vw, 5rem)',
          textAlign: 'left',
        }}
      >
        {/* Article title */}
        <h3
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.25rem, 2.4vw, 2rem)',
            fontWeight:    500,
            color:         INK,
            lineHeight:    1.2,
            letterSpacing: '-0.01em',
            margin:        '0 0 clamp(1rem, 2vw, 1.5rem)',
          }}
        >
          <Words text={DATA.articleTitle} attr="data-ch1-article-title" />
        </h3>

        {/* Article body */}
        <p
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.88rem, 1.15vw, 1rem)',
            lineHeight: 1.72,
            color:      '#5e5e5e',
            maxWidth:   '64ch',
            margin:     '0 0 clamp(1.8rem, 3.5vw, 2.8rem)',
          }}
        >
          <Words text={DATA.articleBody} attr="data-ch1-article-body" />
        </p>

        {/* Secondary heading */}
        <h4
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(0.95rem, 1.5vw, 1.25rem)',
            fontWeight:    500,
            color:         INK,
            lineHeight:    1.25,
            letterSpacing: '0.01em',
            margin:        '0 0 0.7rem',
          }}
        >
          <Words text={DATA.secondaryTitle} attr="data-ch1-secondary-title" />
        </h4>

        {/* Secondary body */}
        <p
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.88rem, 1.15vw, 1rem)',
            lineHeight: 1.72,
            color:      '#5e5e5e',
            maxWidth:   '64ch',
            margin:     0,
          }}
        >
          <Words text={DATA.secondaryBody} attr="data-ch1-secondary-body" />
        </p>
      </div>
    </section>
  )
}
