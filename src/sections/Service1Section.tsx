import { Fragment, useRef, useEffect, useCallback } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Service1Section
 * ─────────────────────────────────────────────────────────────────────
 * Horizontal services carousel:
 *  • Heading on top.
 *  • A mouse-draggable track of tall image cards + labels. Scrolling runs
 *    through a single rAF lerp (track eases toward a target) so dragging,
 *    momentum and scrubbing all feel buttery-smooth.
 *  • A bottom scroll-progress bar with an "NN / NN" page counter that also
 *    works as a click/drag scrubber.
 *
 * Animation references the content sections:
 *  • Heading & labels reveal word-by-word (opacity + blur).
 *  • Everything slides in from a 30px left offset with smooth easing.
 *  • Card images track the cursor with a subtle lerped parallax.
 *
 * Reusable: edit SERVICES to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const FONT = "'Instrument Sans', system-ui, sans-serif"
const INK  = '#1A1A1A'

type Service = { label: string; img: string }

const SERVICES: Service[] = [
  { label: 'Web Design',        img: '/credit-6-img-1.webp' },
  { label: 'Brand Consulting',  img: '/event-vip.png' },
  { label: 'Digital Marketing', img: '/credit-6-img-3.jpg' },
  { label: 'Copywriting',       img: '/blog2-img-1.png' },
  { label: 'Photography',       img: '/event-geneva.png' },
  { label: 'Strategy',          img: '/credit-6-img-4.jpg' },
]

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Renders text as individually animatable word spans.
 * Trailing space kept OUTSIDE the inline-block span so it isn't trimmed.
 */
function Words({ text, attr }: { text: string; attr: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => {
        const props: Record<string, string> = { [attr]: '' }
        return (
          <Fragment key={i}>
            <span
              {...props}
              className="inline-block"
              style={{ willChange: 'opacity, filter, transform' }}
            >
              {word}
            </span>
            {' '}
          </Fragment>
        )
      })}
    </>
  )
}

export function Service1Section() {
  const root      = useRef<HTMLElement>(null)
  const trackRef  = useRef<HTMLDivElement>(null)
  const barRef    = useRef<HTMLDivElement>(null)
  const fillRef   = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const frameRefs = useRef<HTMLDivElement[]>([])
  const bgRefs    = useRef<HTMLDivElement[]>([])

  // ── Live metrics (fill fraction + page counter) ───────────────────
  const readMetrics = useCallback(() => {
    const track = trackRef.current
    if (!track) return null
    const max = track.scrollWidth - track.clientWidth
    const a = track.children[0] as HTMLElement | undefined
    const b = track.children[1] as HTMLElement | undefined
    const step = a && b ? b.offsetLeft - a.offsetLeft : track.clientWidth
    const total = Math.max(1, Math.round(max / step) + 1)
    const page  = Math.min(total, Math.max(1, Math.round(track.scrollLeft / step) + 1))
    const base  = 1 / total
    const frac  = max > 0 ? track.scrollLeft / max : 0
    const fill  = base + frac * (1 - base)
    return { max, total, page, fill }
  }, [])

  // ── Smooth scrolling engine: drag + momentum + scrubber + lerp ────
  useEffect(() => {
    const track = trackRef.current
    const bar   = barRef.current
    if (!track) return

    const maxScroll = () => track.scrollWidth - track.clientWidth
    const clampS = (v: number) => Math.max(0, Math.min(maxScroll(), v))

    let current = track.scrollLeft
    let target  = current
    let dragging = false
    let scrubbing = false
    let startX = 0, startTarget = 0, lastX = 0, vel = 0, moved = false
    let raf = 0

    const paint = () => {
      const m = readMetrics()
      if (!m) return
      if (fillRef.current)    fillRef.current.style.width = `${Math.min(100, Math.max(0, m.fill * 100))}%`
      if (counterRef.current) counterRef.current.textContent = `${pad(m.page)} / ${pad(m.total)}`
    }

    const loop = () => {
      // When idle, follow any native scroll (trackpad / programmatic) so we never fight it
      if (!dragging && !scrubbing && Math.abs(target - current) < 0.5) {
        const sl = track.scrollLeft
        if (Math.abs(sl - current) > 0.5) { current = sl; target = sl }
      }
      current += (target - current) * 0.12
      if (Math.abs(target - current) < 0.4) current = target
      if (Math.abs(track.scrollLeft - current) > 0.4) track.scrollLeft = current
      paint()
      raf = requestAnimationFrame(loop)
    }

    // ── Card drag ──
    const onDown = (e: PointerEvent) => {
      dragging = true; moved = false
      startX = e.clientX; lastX = e.clientX
      current = track.scrollLeft; startTarget = current; target = current
      vel = 0
      track.setPointerCapture(e.pointerId)
      track.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) moved = true
      target = clampS(startTarget - dx)
      vel = e.clientX - lastX
      lastX = e.clientX
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      track.style.cursor = 'grab'
      try { track.releasePointerCapture(e.pointerId) } catch { /* noop */ }
      // project momentum into the target — the lerp eases the rest
      target = clampS(target - vel * 16)
    }
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation() } }

    // ── Progress-bar scrubber ──
    const seek = (clientX: number) => {
      if (!bar) return
      const r = bar.getBoundingClientRect()
      const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width))
      target = clampS(ratio * maxScroll())
    }
    const onBarDown = (e: PointerEvent) => { scrubbing = true; bar?.setPointerCapture(e.pointerId); seek(e.clientX) }
    const onBarMove = (e: PointerEvent) => { if (scrubbing) seek(e.clientX) }
    const onBarUp   = (e: PointerEvent) => { scrubbing = false; try { bar?.releasePointerCapture(e.pointerId) } catch { /* noop */ } }

    const onResize = () => { target = clampS(target) }

    track.addEventListener('pointerdown', onDown)
    track.addEventListener('pointermove', onMove)
    track.addEventListener('pointerup', onUp)
    track.addEventListener('pointercancel', onUp)
    track.addEventListener('click', onClick, true)
    bar?.addEventListener('pointerdown', onBarDown)
    bar?.addEventListener('pointermove', onBarMove)
    bar?.addEventListener('pointerup', onBarUp)
    bar?.addEventListener('pointercancel', onBarUp)
    window.addEventListener('resize', onResize)

    paint()
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      track.removeEventListener('pointerdown', onDown)
      track.removeEventListener('pointermove', onMove)
      track.removeEventListener('pointerup', onUp)
      track.removeEventListener('pointercancel', onUp)
      track.removeEventListener('click', onClick, true)
      bar?.removeEventListener('pointerdown', onBarDown)
      bar?.removeEventListener('pointermove', onBarMove)
      bar?.removeEventListener('pointerup', onBarUp)
      bar?.removeEventListener('pointercancel', onBarUp)
      window.removeEventListener('resize', onResize)
    }
  }, [readMetrics])

  // ── Mouse parallax on each card image ─────────────────────────────
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pairs = frameRefs.current
      .map((frame, i) => ({ frame, bg: bgRefs.current[i] }))
      .filter(p => p.frame && p.bg)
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
        s.cx += (s.tx - s.cx) * 0.055
        s.cy += (s.ty - s.cy) * 0.055
        gsap.set(bg, { x: s.cx * 16, y: s.cy * 11 })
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

  // ── Scroll-reveal: left-origin slide + opacity/blur, SCRUBBED to scroll ──
  // Reveals as the section enters and REVERSES when scrolling back up.
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const title  = q('[data-s1-title]')
      const labels = q('[data-s1-label]')
      const cards  = q('[data-s1-card]')
      const bar    = q('[data-s1-bar]')

      gsap.set([title, labels], { opacity: 0, x: -24, filter: 'blur(10px)' })
      gsap.set(cards, { opacity: 0, x: -40, filter: 'blur(8px)' })
      gsap.set(bar, { opacity: 0, x: -24 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([title, labels, cards, bar], { opacity: 1, x: 0, filter: 'blur(0px)' })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: 1 },
      })

      tl.to(title, {
        opacity: 1, x: 0, filter: 'blur(0px)',
        duration: 1.0, ease: 'power2.out', stagger: 0.04,
      })
      tl.to(cards, {
        opacity: 1, x: 0, filter: 'blur(0px)',
        duration: 1.2, ease: 'power2.out', stagger: 0.08,
      }, '-=0.7')
      tl.to(labels, {
        opacity: 1, x: 0, filter: 'blur(0px)',
        duration: 0.9, ease: 'power2.out', stagger: 0.03,
      }, '-=0.9')
      tl.to(bar, {
        opacity: 1, x: 0,
        duration: 0.8, ease: 'power2.out',
      }, '-=0.7')

    },
    { scope: root },
  )

  return (
    <section
      id="service-1"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(3.5rem, 7vw, 7rem) 0',
        overflow:        'hidden',
      }}
    >
      {/* Heading */}
      <div style={{ padding: '0 clamp(2.5rem, 5vw, 5.5rem)', marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
        <h2
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.5rem, 2.6vw, 2.4rem)',
            fontWeight:    500,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            color:         INK,
            margin:        0,
            lineHeight:    1.1,
          }}
        >
          <Words text="Our Services" attr="data-s1-title" />
        </h2>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="no-scrollbar flex overflow-x-auto"
        style={{
          gap:         'clamp(1rem, 1.8vw, 1.6rem)',
          padding:     '0 clamp(2.5rem, 5vw, 5.5rem)',
          cursor:      'grab',
          touchAction: 'pan-y',
        }}
      >
        {SERVICES.map((service, i) => (
          <article
            key={i}
            data-s1-card
            className="shrink-0"
            style={{ width: 'clamp(260px, 30vw, 540px)' }}
          >
            {/* Image frame with parallax inner */}
            <div
              ref={(el) => { if (el) frameRefs.current[i] = el }}
              className="ri-frame relative w-full overflow-hidden"
              style={{ aspectRatio: '3 / 4' }}
            >
              <div
                ref={(el) => { if (el) bgRefs.current[i] = el }}
                className="absolute will-change-transform"
                style={{ inset: '-5%' }}
              >
                <img
                  src={service.img}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="ri-zoom-layer h-full w-full object-cover object-center select-none"
                />
              </div>
            </div>

            {/* Label */}
            <p
              style={{
                fontFamily:    FONT,
                fontSize:      'clamp(0.78rem, 1vw, 0.95rem)',
                fontWeight:    500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color:         INK,
                margin:        'clamp(1rem, 1.6vw, 1.4rem) 0 0',
              }}
            >
              <Words text={service.label} attr="data-s1-label" />
            </p>
          </article>
        ))}
      </div>

      {/* Scroll-progress bar + counter */}
      <div
        data-s1-bar
        className="flex items-center"
        style={{
          padding:   '0 clamp(2.5rem, 5vw, 5.5rem)',
          marginTop: 'clamp(2.5rem, 5vw, 4rem)',
          gap:       'clamp(1.2rem, 2.5vw, 2.5rem)',
        }}
      >
        <div
          ref={barRef}
          className="relative flex-1"
          style={{ height: '2px', background: 'rgba(0,0,0,0.12)', cursor: 'pointer', touchAction: 'none' }}
        >
          <div
            ref={fillRef}
            className="absolute left-0 top-0 h-full"
            style={{ width: '0%', background: INK }}
          />
        </div>
        <span
          ref={counterRef}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(0.78rem, 0.95vw, 0.92rem)',
            fontWeight:    500,
            letterSpacing: '0.08em',
            color:         '#9a9a9a',
            whiteSpace:    'nowrap',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          01 / 01
        </span>
      </div>
    </section>
  )
}
