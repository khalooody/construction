import { useRef, useEffect } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * ContentHeader2Section
 * ─────────────────────────────────────────────────────────────────────
 * Three-zone layout:
 *  • Top    — full-width image, no overlay, no text (pure photo).
 *             Background tracks the cursor with a subtle lerped parallax.
 *  • Middle — large dark hero title below the image.
 *  • Bottom — article sub-content (title + body + secondary title + body).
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

/** Renders text as individually animatable word spans — same pattern as FaqSection. */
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

export function ContentHeader2Section() {
  const root    = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const bgRef   = useRef<HTMLDivElement>(null)

  // ── Mouse parallax on the image band ─────────────────────────────
  useEffect(() => {
    const hero = heroRef.current
    const bg   = bgRef.current
    if (!hero || !bg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let tx = 0, ty = 0
    let cx = 0, cy = 0

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect()
      tx = ((e.clientX - r.left)  / r.width  - 0.5) * 2
      ty = ((e.clientY - r.top)   / r.height - 0.5) * 2
    }
    const onLeave = () => { tx = 0; ty = 0 }

    const tick = () => {
      cx += (tx - cx) * 0.055
      cy += (ty - cy) * 0.055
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

  // ── Scroll-reveal: word-by-word opacity + blur (FAQ pattern) ─────
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const heroWords      = q('[data-ch2-hero]')
      const articleTitle   = q('[data-ch2-article-title]')
      const articleBody    = q('[data-ch2-article-body]')
      const secondaryTitle = q('[data-ch2-secondary-title]')
      const secondaryBody  = q('[data-ch2-secondary-body]')

      gsap.set([heroWords, articleTitle, articleBody, secondaryTitle, secondaryBody],
        { opacity: 0, filter: 'blur(12px)' })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([heroWords, articleTitle, articleBody, secondaryTitle, secondaryBody],
          { opacity: 1, filter: 'blur(0px)' })
        return
      }

      // Hero title — triggers as the title block enters view
      gsap.to(heroWords, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power3.out', stagger: 0.038,
        scrollTrigger: { trigger: q('[data-ch2-hero-block]')[0], start: 'top 80%', once: true },
      })

      // Article content — triggers on its own block
      const tl = gsap.timeline({
        scrollTrigger: { trigger: q('[data-ch2-content]')[0], start: 'top 78%', once: true },
      })

      tl.to(articleTitle, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power3.out', stagger: 0.04,
      })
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
      id="content-header-2"
      ref={root}
      className="light-section w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      {/* Outer wrapper — wide layout with side padding only */}
      <div
        style={{
          padding: 'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 3vw, 3rem) 0',
        }}
      >

        {/* ══════════════════════════════════════════════════════════════
            Image band — framed card with rounded corners, no overlay
            clip-path used (not overflow:hidden alone) so the GPU-composited
            will-change:transform child is correctly clipped at all sizes.
        ══════════════════════════════════════════════════════════════ */}
        <div
          ref={heroRef}
          className="relative w-full"
          style={{
            aspectRatio:  '16 / 6',
            minHeight:    '200px',
            maxHeight:    '520px',
            borderRadius: '14px',
            overflow:     'hidden',
            clipPath:     'inset(0 round 14px)',
          }}
        >
          {/* Oversized so parallax shift never exposes edges */}
          <div
            ref={bgRef}
            className="absolute will-change-transform"
            style={{ inset: '-5%' }}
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
        </div>

        {/* ══════════════════════════════════════════════════════════════
            Hero title — centered on md+ screens
        ══════════════════════════════════════════════════════════════ */}
        <div
          data-ch2-hero-block
          className="w-full md:text-center"
          style={{
            paddingTop: 'clamp(1.6rem, 3.5vw, 3rem)',
            maxWidth:   '960px',
            margin:     '0 auto',
          }}
        >
          <h2
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(1.9rem, 4.2vw, 4.2rem)',
              fontWeight:    500,
              lineHeight:    1.1,
              letterSpacing: '-0.02em',
              color:         INK,
              margin:        0,
            }}
          >
            <Words text={DATA.heroTitle} attr="data-ch2-hero" />
          </h2>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            Article content — centered on md+ screens
        ══════════════════════════════════════════════════════════════ */}
        <div
          data-ch2-content
          className="md:mx-auto"
          style={{
            maxWidth: '860px',
            padding:  'clamp(2rem, 4vw, 3.5rem) 0 clamp(2.5rem, 5.5vw, 5rem)',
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
            <Words text={DATA.articleTitle} attr="data-ch2-article-title" />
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
            <Words text={DATA.articleBody} attr="data-ch2-article-body" />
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
            <Words text={DATA.secondaryTitle} attr="data-ch2-secondary-title" />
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
            <Words text={DATA.secondaryBody} attr="data-ch2-secondary-body" />
          </p>
        </div>

      </div>
    </section>
  )
}
