import { Fragment, useRef, useEffect } from 'react'
import { gsap } from '@/lib/register-gsap'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Content3Section
 * ─────────────────────────────────────────────────────────────────────
 * Layout mirrors Features3 — 40/60 grid:
 *  • Left  — a small offset image that stays STICKY while the column scrolls.
 *  • Right — title, a wide landscape image, then body copy.
 *
 * Interactions & animation come from Content1:
 *  • Both images track the cursor with a subtle lerped parallax.
 *  • Title, body & image frames reveal with the blog motion (`useBlogReveal`):
 *    words slide in from the left + de-blur, scrubbed to scroll so they
 *    REVERSE on scroll-back.
 *
 * Reusable: edit DATA / images to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const IMG_SMALL = '/news-dress-watch.png'   // left offset image (dress watch)
const IMG_WIDE  = '/blog2-img-2.png'        // right wide image (city skyline)

const FONT = "'Instrument Sans', system-ui, sans-serif"
const INK  = '#1A1A1A'

const DATA = {
  title: 'Adobe Completes Semrush Acquisition',
  body:  'Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem placerat in id cursus mi. Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet consectetur adipiscing elit quisque faucibus ex sapien. Quisque faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque sem plac.',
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

export function Content3Section() {
  const root     = useRef<HTMLElement>(null)
  const smallRef = useRef<HTMLDivElement>(null)   // small image frame
  const smallBg  = useRef<HTMLDivElement>(null)   // small image inner (parallax)
  const wideRef  = useRef<HTMLDivElement>(null)   // wide image frame
  const wideBg   = useRef<HTMLDivElement>(null)   // wide image inner (parallax)

  // ── Mouse parallax — identical lerp/feel to Content1 ──────────────
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pairs: Array<{ frame: HTMLDivElement; bg: HTMLDivElement }> = []
    if (smallRef.current && smallBg.current) pairs.push({ frame: smallRef.current, bg: smallBg.current })
    if (wideRef.current  && wideBg.current)  pairs.push({ frame: wideRef.current,  bg: wideBg.current })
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
      id="content-3"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor:     'var(--color-surface)',
        display:             'grid',
        gridTemplateColumns: '40fr 60fr',
        padding:             'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
        gap:                 'clamp(2rem, 4vw, 4rem)',
      }}
    >
      {/* ── Left column — small offset, sticky image ── */}
      <div className="flex flex-col">
        <div
          ref={smallRef}
          data-img-reveal="left"
          className="ri-frame relative overflow-hidden"
          style={{
            width:       'min(100%, clamp(220px, 22vw, 320px))',
            aspectRatio: '3 / 4',
            marginTop:   'clamp(4rem, 9vw, 9rem)',
            marginLeft:  'auto',
            marginRight: 'auto',
            position:    'sticky',
            top:         'clamp(1.5rem, 4vw, 3rem)',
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
      </div>

      {/* ── Right column — title, wide image, body ── */}
      <div className="flex flex-col">
        {/* Title */}
        <h2
          data-reveal
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.8rem, 3vw, 2.8rem)',
            fontWeight:    500,
            lineHeight:    1.15,
            letterSpacing: '-0.015em',
            color:         INK,
            margin:        0,
            maxWidth:      '24ch',
          }}
        >
          <Words text={DATA.title} />
        </h2>

        {/* Wide landscape image */}
        <div
          ref={wideRef}
          data-img-reveal="right"
          className="ri-frame relative w-full overflow-hidden lg:max-w-[78%]"
          style={{
            aspectRatio: '16 / 10',
            marginTop:   'clamp(1.5rem, 3vw, 2.5rem)',
          }}
        >
          <div
            ref={wideBg}
            className="absolute will-change-transform"
            style={{ inset: '-5%' }}
          >
            <img
              src={IMG_WIDE}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className="ri-zoom-layer h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Body */}
        <p
          data-reveal
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.95rem, 1.15vw, 1.15rem)',
            lineHeight: 1.8,
            color:      INK,
            maxWidth:   '72ch',
            margin:     'clamp(1.8rem, 3vw, 2.8rem) 0 0',
          }}
        >
          <Words text={DATA.body} />
        </p>
      </div>
    </section>
  )
}
