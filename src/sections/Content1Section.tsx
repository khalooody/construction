import { Fragment, useRef, useEffect } from 'react'
import { gsap } from '@/lib/register-gsap'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Content1Section
 * ─────────────────────────────────────────────────────────────────────
 * Two-column editorial layout:
 *  • Left  — title, a framed secondary image, then body copy.
 *            On desktop this whole block is STICKY: it stays pinned while
 *            the tall right image scrolls past, releasing at its end.
 *  • Right — one large feature image filling the column height.
 *
 * Both images track the cursor with the same subtle lerped parallax as
 * ContentHeader1, clipped inside their rounded frames.
 *
 * Text & image reveals use the blog motion (`useBlogReveal`): words slide in
 * from the left while de-blurring and image frames slide in — all scrubbed to
 * scroll, so every reveal REVERSES when you scroll back up.
 * ─────────────────────────────────────────────────────────────────────
 */

const IMG_SMALL = '/blog2-img-2.png'        // left framed image (city skyline)
const IMG_LARGE = '/news-dress-watch.png'   // right feature image (dress watch)

const FONT = "'Instrument Sans', system-ui, sans-serif"
const INK  = '#1A1A1A'

const DATA = {
  title: 'Adobe Completes Semrush Acquisition',
  body:  'Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi.',
}

/**
 * Renders text as individually animatable word spans tagged `data-rt-word`,
 * which `useBlogReveal` slides in from the left + de-blurs (scrubbed/reversible).
 * The trailing space is kept OUTSIDE the inline-block span — otherwise the
 * block formatting context trims it and words collapse together.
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

export function Content1Section() {
  const root      = useRef<HTMLElement>(null)
  const smallRef  = useRef<HTMLDivElement>(null)   // small image frame
  const smallBg   = useRef<HTMLDivElement>(null)   // small image inner (parallax)
  const largeRef  = useRef<HTMLDivElement>(null)   // large image frame
  const largeBg   = useRef<HTMLDivElement>(null)   // large image inner (parallax)

  // ── Mouse parallax — identical lerp/feel to ContentHeader1 ────────
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pairs: Array<{ frame: HTMLDivElement; bg: HTMLDivElement }> = []
    if (smallRef.current && smallBg.current) pairs.push({ frame: smallRef.current, bg: smallBg.current })
    if (largeRef.current && largeBg.current) pairs.push({ frame: largeRef.current, bg: largeBg.current })
    if (!pairs.length) return

    const states = pairs.map(() => ({ tx: 0, ty: 0, cx: 0, cy: 0 }))
    let raf = 0

    const movers = pairs.map(({ frame }, i) => (e: MouseEvent) => {
      const r = frame.getBoundingClientRect()
      states[i].tx = ((e.clientX - r.left) / r.width  - 0.5) * 2
      states[i].ty = ((e.clientY - r.top)  / r.height - 0.5) * 2
    })
    const leavers = pairs.map((_, i) => () => { states[i].tx = 0; states[i].ty = 0 })

    pairs.forEach(({ frame }, i) => {
      frame.addEventListener('mousemove', movers[i])
      frame.addEventListener('mouseleave', leavers[i])
    })

    const tick = () => {
      pairs.forEach(({ bg }, i) => {
        const s = states[i]
        s.cx += (s.tx - s.cx) * 0.055   // slow lerp → silky ease
        s.cy += (s.ty - s.cy) * 0.055
        gsap.set(bg, { x: s.cx * 22, y: s.cy * 13 })   // ±22px / ±13px max shift
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      pairs.forEach(({ frame }, i) => {
        frame.removeEventListener('mousemove', movers[i])
        frame.removeEventListener('mouseleave', leavers[i])
      })
      cancelAnimationFrame(raf)
    }
  }, [])

  // ── Scroll reveal: scrubbed/reversible blog motion ───────────────
  useBlogReveal(root)

  return (
    <section
      id="content-1"
      ref={root}
      className="light-section w-full"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div
        className="mx-auto grid grid-cols-1 items-start lg:grid-cols-[0.85fr_1.6fr]"
        style={{
          maxWidth: '1560px',
          gap:      'clamp(2rem, 5vw, 5.5rem)',
          padding:  'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 4rem)',
        }}
      >
        {/* ── Left column — sticky content block on desktop ─────────── */}
        <div
          className="flex flex-col lg:sticky lg:self-start"
          style={{ top: '5rem' }}
        >
          {/* Title */}
          <h2
            data-reveal
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(1.7rem, 2.6vw, 2.6rem)',
              fontWeight:    500,
              lineHeight:    1.18,
              letterSpacing: '-0.015em',
              color:         INK,
              margin:        '0 0 clamp(1.8rem, 3vw, 2.6rem)',
              maxWidth:      '16ch',
            }}
          >
            <Words text={DATA.title} />
          </h2>

          {/* Small framed image */}
          <div
            ref={smallRef}
            data-img-reveal="left"
            className="ri-frame relative w-full"
            style={{
              aspectRatio:  '16 / 9',
              maxWidth:     '480px',
              borderRadius: '12px',
              overflow:     'hidden',
              clipPath:     'inset(0 round 12px)',
              marginBottom: 'clamp(1.8rem, 3vw, 2.6rem)',
            }}
          >
            <div
              ref={smallBg}
              className="absolute will-change-transform"
              style={{ inset: '-5%' }}
            >
              <img
                src={IMG_SMALL}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="ri-zoom-layer h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Body copy */}
          <p
            data-reveal
            style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.95rem, 1.2vw, 1.1rem)',
              lineHeight: 1.72,
              color:      '#3f3f3f',
              maxWidth:   '46ch',
              margin:     0,
            }}
          >
            <Words text={DATA.body} />
          </p>
        </div>

        {/* ── Right column — large feature image (full, square corners) ── */}
        <div
          ref={largeRef}
          data-img-reveal="right"
          className="ri-frame relative w-full"
          style={{
            aspectRatio: '4 / 5',
            overflow:    'hidden',
          }}
        >
          <div
            ref={largeBg}
            className="absolute will-change-transform"
            style={{ inset: '-5%' }}
          >
            <img
              src={IMG_LARGE}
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
