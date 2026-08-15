import { Fragment, useRef, useEffect } from 'react'
import { gsap } from '@/lib/register-gsap'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Content2Section
 * ─────────────────────────────────────────────────────────────────────
 * Layout mirrors Features2 — image left (~42%), text right (~58%),
 * vertically centered. The interactions & animation come from Content1:
 *  • Image tracks the cursor with a subtle lerped parallax.
 *  • Text & image reveal with the blog motion (`useBlogReveal`): words slide
 *    in from the left + de-blur, scrubbed to scroll so they REVERSE on
 *    scroll-back.
 *
 * Reusable: edit DATA / IMG to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const IMG  = '/news-dress-watch.png'

const FONT = "'Instrument Sans', system-ui, sans-serif"
const INK  = '#1A1A1A'

const DATA = {
  title:          'Adobe Completes Semrush Acquisition',
  body:           'Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi.',
  secondaryTitle: 'Secondary Subject',
  secondaryBody:  'Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi.',
}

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

export function Content2Section() {
  const root    = useRef<HTMLElement>(null)
  const imgRef  = useRef<HTMLDivElement>(null)   // image frame
  const imgBg   = useRef<HTMLDivElement>(null)   // image inner (parallax)

  // ── Mouse parallax — identical lerp/feel to Content1 ──────────────
  useEffect(() => {
    const frame = imgRef.current
    const bg    = imgBg.current
    if (!frame || !bg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let tx = 0, ty = 0
    let cx = 0, cy = 0

    const onMove = (e: MouseEvent) => {
      const r = frame.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width  - 0.5) * 2
      ty = ((e.clientY - r.top)  / r.height - 0.5) * 2
    }
    const onLeave = () => { tx = 0; ty = 0 }

    const tick = () => {
      cx += (tx - cx) * 0.055   // slow lerp → silky ease
      cy += (ty - cy) * 0.055
      gsap.set(bg, { x: cx * 22, y: cy * 13 })   // ±22px / ±13px max shift
      raf = requestAnimationFrame(tick)
    }

    frame.addEventListener('mousemove', onMove)
    frame.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      frame.removeEventListener('mousemove', onMove)
      frame.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  // ── Scroll reveal: scrubbed/reversible blog motion ───────────────
  useBlogReveal(root)

  return (
    <section
      id="content-2"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor:     'var(--color-surface)',
        display:             'grid',
        gridTemplateColumns: '42fr 58fr',
        alignItems:          'center',
        paddingTop:          'clamp(2.5rem, 5vw, 5rem)',
        paddingBottom:       'clamp(2.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Left — large image, square corners, inset from left edge ── */}
      <div
        className="flex items-center"
        style={{ paddingLeft: 'clamp(1.5rem, 4vw, 4rem)' }}
      >
        <div
          ref={imgRef}
          data-img-reveal="left"
          className="ri-frame relative overflow-hidden"
          style={{
            width:       'min(100%, clamp(300px, 38vw, 560px))',
            aspectRatio: '4 / 5',
          }}
        >
          {/* Oversized inner so parallax shift never exposes edges */}
          <div
            ref={imgBg}
            className="absolute will-change-transform"
            style={{ inset: '-5%' }}
          >
            <img
              src={IMG}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className="ri-zoom-layer h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* ── Right — text ── */}
      <div
        className="flex flex-col justify-center"
        style={{ padding: 'clamp(2rem, 4vw, 4rem) clamp(2rem, 8vw, 10rem) clamp(2rem, 4vw, 4rem) clamp(2rem, 4vw, 4rem)' }}
      >
        {/* Title */}
        <h2
          data-reveal
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.6rem, 2.6vw, 2.5rem)',
            fontWeight:    500,
            lineHeight:    1.18,
            letterSpacing: '-0.015em',
            color:         INK,
            margin:        '0 0 clamp(1.4rem, 2.4vw, 2rem)',
            maxWidth:      '22ch',
          }}
        >
          <Words text={DATA.title} />
        </h2>

        {/* Body */}
        <p
          data-reveal
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.95rem, 1.2vw, 1.1rem)',
            lineHeight: 1.72,
            color:      '#3f3f3f',
            maxWidth:   '52ch',
            margin:     '0 0 clamp(2rem, 3.5vw, 3rem)',
          }}
        >
          <Words text={DATA.body} />
        </p>

        {/* Secondary heading */}
        <h3
          data-reveal
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.1rem, 1.7vw, 1.4rem)',
            fontWeight:    500,
            lineHeight:    1.25,
            letterSpacing: '-0.01em',
            color:         INK,
            margin:        '0 0 clamp(0.7rem, 1.4vw, 1rem)',
          }}
        >
          <Words text={DATA.secondaryTitle} />
        </h3>

        {/* Secondary body */}
        <p
          data-reveal
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.95rem, 1.2vw, 1.1rem)',
            lineHeight: 1.72,
            color:      '#3f3f3f',
            maxWidth:   '52ch',
            margin:     0,
          }}
        >
          <Words text={DATA.secondaryBody} />
        </p>
      </div>
    </section>
  )
}
