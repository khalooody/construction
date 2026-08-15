import { Fragment, useRef, useEffect } from 'react'
import { gsap } from '@/lib/register-gsap'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Content4Section
 * ─────────────────────────────────────────────────────────────────────
 * Centered editorial layout:
 *  • Top    — large two-tone headline (dark lead, muted tail).
 *  • Bottom — one wide landscape image, centered.
 *
 * Interactions & animation come from Content1:
 *  • Image tracks the cursor with a subtle lerped parallax.
 *  • Headline & image reveal with the blog motion (`useBlogReveal`): words
 *    slide in from the left + de-blur, scrubbed to scroll so they REVERSE on
 *    scroll-back.
 *
 * Reusable: edit DATA / IMG to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const IMG = '/blog2-img-2.png'   // wide image (city skyline)

const FONT  = "'Instrument Sans', system-ui, sans-serif"
const INK   = '#1A1A1A'
const MUTED = '#b3b3b3'

const DATA = {
  titleDark:  'Forged in Design, Fuelled by Vision, We Reimagined Icons',
  titleMuted: 'with Soul, Beauty and Precision, This is the World of Singer',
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

export function Content4Section() {
  const root   = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)   // image frame
  const imgBg  = useRef<HTMLDivElement>(null)   // image inner (parallax)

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
      id="content-4"
      ref={root}
      className="light-section w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div
        className="mx-auto flex flex-col items-center"
        style={{
          maxWidth: '1280px',
          padding:  'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
        }}
      >
        {/* Two-tone headline */}
        <h2
          data-reveal
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.5rem, 2.9vw, 2.7rem)',
            fontWeight:    500,
            lineHeight:    1.25,
            letterSpacing: '-0.015em',
            color:         INK,
            margin:        '0 0 clamp(2rem, 4vw, 3.5rem)',
            maxWidth:      '30ch',
            textAlign:     'left',
          }}
        >
          <Words text={DATA.titleDark} />
          <span style={{ color: MUTED }}>
            <Words text={DATA.titleMuted} />
          </span>
        </h2>

        {/* Wide centered image */}
        <div
          ref={imgRef}
          data-img-reveal="left"
          className="ri-frame relative overflow-hidden"
          style={{
            width:       'min(100%, 1040px)',
            aspectRatio: '16 / 10',
          }}
        >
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
    </section>
  )
}
