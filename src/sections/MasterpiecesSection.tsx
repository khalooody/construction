import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/register-gsap'

/*
 * Masterpieces Available For Acquisition
 * ─────────────────────────────────────────────
 * A horizontally swipeable / draggable product carousel.
 *
 * Layout per ref:
 *   [section heading ──────────────────── Visit Showroom CTA]
 *   [   ← inactive   |   ACTIVE (centered, prominent)   |   inactive →   ]
 *   [                              ←   →   ─────────  ]   (arrows + progress)
 *
 * Behaviour:
 *   • Active card sits centered in the viewport, full opacity & scale.
 *   • Side cards fade & shrink (transform-only — keeps layout stable).
 *   • Pointer / touch drag with snap-on-release threshold.
 *   • Arrow buttons + clicking a side card both navigate.
 *   • GSAP powers all transitions (track translate, card scale/opacity).
 *   • prefers-reduced-motion → instant transitions.
 */

const INK    = '#0a0a0a'
const COPPER = '#b87a4d'
const MUTED  = 'rgba(10,10,10,0.55)'

type Product = {
  brand:   string
  model:   string
  /** USD list price */
  price:   number
  img:     string
  alt:     string
}

const PRODUCTS: Product[] = [
  {
    brand:   'Rolex',
    model:   'GMT-Master II',
    price:   13_500,
    img:     '/product-rolex-gmt.png',
    alt:     'Rolex GMT-Master II 116710LN with black ceramic bezel',
  },
  {
    brand:   'TAG Heuer',
    model:   'Carrera Day-Date',
    price:   4_250,
    img:     '/product-tag-carrera.png',
    alt:     'Master watchmaker adjusting a mechanical movement with tweezers under a jeweler\'s loupe',
  },
  {
    brand:   'Rolex',
    model:   'Cosmograph Daytona',
    price:   96_000,
    img:     '/product-rolex-daytona.png',
    alt:     'Rolex Cosmograph Daytona 116519LN white gold with meteorite dial',
  },
]

/* User asked for 6 slides total via repeating the 3 products. */
const SLIDES: Product[] = [...PRODUCTS, ...PRODUCTS]

/* ── small UI helpers ─────────────────────────────────────────────────── */

function Arrow({ fill = COPPER, size = 14 }: { fill?: string; size?: number }) {
  return (
    <svg
      className="shrink-0"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <polygon points="2,1 13,7 2,13" fill={fill} />
    </svg>
  )
}

function OutlinedCTA({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="
        inline-flex w-fit items-center gap-3
        border px-4 py-2.5
        transition-colors duration-300
      "
      style={{
        fontSize:      '0.7rem',
        letterSpacing: '0.18em',
        fontWeight:    500,
        borderColor:   'rgba(10,10,10,0.45)',
        color:         INK,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = COPPER)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(10,10,10,0.45)')}
    >
      <span className="uppercase">{label}</span>
      <Arrow />
    </a>
  )
}

function formatPrice(n: number) {
  return '$' + n.toLocaleString('en-US')
}

/* ── main section ─────────────────────────────────────────────────────── */

export function MasterpiecesSection() {
  const root        = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const cardsRef    = useRef<Array<HTMLElement | null>>([])

  const [activeIndex, setActiveIndex] = useState(0)
  const [metrics, setMetrics] = useState<{ vw: number; cw: number; gap: number } | null>(null)

  const total = SLIDES.length
  const reduced = useMemo(
    () => typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  /* ── measurement: viewport width, card width, column gap ────────────── */
  useLayoutEffect(() => {
    const measure = () => {
      const vp = viewportRef.current
      const tr = trackRef.current
      if (!vp || !tr) return
      const firstCard = tr.children[0] as HTMLElement | undefined
      if (!firstCard) return
      const cs = window.getComputedStyle(tr)
      setMetrics({
        vw:  vp.clientWidth,
        cw:  firstCard.offsetWidth,
        gap: parseFloat(cs.columnGap || cs.gap || '0') || 0,
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  /* ── animate to active slide whenever activeIndex / metrics change ──── */
  useGSAP(
    () => {
      if (!metrics || !trackRef.current) return
      const { vw, cw, gap } = metrics
      const targetX = (vw - cw) / 2 - activeIndex * (cw + gap)

      gsap.to(trackRef.current, {
        x: targetX,
        duration: reduced ? 0 : 0.85,
        ease: 'power3.out',
        overwrite: 'auto',
      })

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        const isActive = i === activeIndex
        gsap.to(card, {
          scale:    isActive ? 1     : 0.78,
          opacity:  isActive ? 1     : 0.45,
          duration: reduced ? 0 : 0.7,
          ease:     'power3.out',
          overwrite: 'auto',
        })
      })
    },
    { dependencies: [activeIndex, metrics], scope: root },
  )

  /* ── entrance reveal: heading + first slide row fade up on scroll ───── */
  useGSAP(
    () => {
      const el = root.current
      if (!el || reduced) return
      const q = gsap.utils.selector(el)

      gsap.from(q('[data-mp-heading]'), {
        opacity: 0, y: 24, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })
      gsap.from(q('[data-mp-cta]'), {
        opacity: 0, y: 14, duration: 0.7, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })
      gsap.from(q('[data-mp-controls]'), {
        opacity: 0, y: 18, duration: 0.7, ease: 'power3.out', delay: 0.25,
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })

      /* After 0.5s delay once the section enters the viewport, snap to the second product. */
      ScrollTrigger.create({
        trigger: el,
        start: 'top 70%',
        once: true,
        onEnter: () => gsap.delayedCall(0.5, () => setActiveIndex(1)),
      })

    },
    { scope: root },
  )

  /* ── pointer / touch drag (single-axis) with snap-on-release ────────── */
  useEffect(() => {
    const vp = viewportRef.current
    const tr = trackRef.current
    if (!vp || !tr) return

    let isDown   = false
    let startX   = 0
    let baseX    = 0
    let pointerId: number | null = null
    let moved    = false

    const onDown = (e: PointerEvent) => {
      if (!metrics) return
      isDown = true
      moved  = false
      startX = e.clientX
      baseX  = (gsap.getProperty(tr, 'x') as number) || 0
      pointerId = e.pointerId
      // المؤشّر قد يكون غادر النافذة قبل الالتقاط — السحب يعمل بدونه.
      try { vp.setPointerCapture(e.pointerId) } catch { /* لا يضرّ */ }
      vp.classList.add('cursor-grabbing')
    }

    const onMove = (e: PointerEvent) => {
      if (!isDown) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) moved = true
      gsap.set(tr, { x: baseX + dx })
    }

    const release = (e: PointerEvent) => {
      if (!isDown || !metrics) return
      isDown = false
      vp.classList.remove('cursor-grabbing')
      // الالتقاط قد يكون أُفلت سلفاً (pointercancel) — التحرير حينها يرمي.
      try { if (pointerId !== null) vp.releasePointerCapture(pointerId) } catch { /* لا يضرّ */ }
      pointerId = null

      const dx        = e.clientX - startX
      const threshold = metrics.cw * 0.18 /* ~1/5 of card width = clear swipe */

      let next = activeIndex
      if (dx <= -threshold)      next = Math.min(activeIndex + 1, total - 1)
      else if (dx >= threshold)  next = Math.max(activeIndex - 1, 0)

      if (next === activeIndex) {
        const { vw, cw, gap } = metrics
        gsap.to(tr, {
          x: (vw - cw) / 2 - activeIndex * (cw + gap),
          duration: 0.4, ease: 'power2.out',
        })
      } else {
        setActiveIndex(next)
      }
    }

    vp.addEventListener('pointerdown',   onDown)
    vp.addEventListener('pointermove',   onMove)
    vp.addEventListener('pointerup',     release)
    vp.addEventListener('pointercancel', release)

    /* Suppress click on inactive cards if the user actually dragged. */
    const onClickCapture = (e: MouseEvent) => {
      if (moved) {
        e.stopPropagation()
        e.preventDefault()
        moved = false
      }
    }
    vp.addEventListener('click', onClickCapture, true)

    return () => {
      vp.removeEventListener('pointerdown',   onDown)
      vp.removeEventListener('pointermove',   onMove)
      vp.removeEventListener('pointerup',     release)
      vp.removeEventListener('pointercancel', release)
      vp.removeEventListener('click', onClickCapture, true)
    }
  }, [metrics, activeIndex, total])

  /* ── keyboard arrow support when the carousel is focused ────────────── */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goPrev() }
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext() }
  }

  const goPrev = () => setActiveIndex((i) => Math.max(i - 1, 0))
  const goNext = () => setActiveIndex((i) => Math.min(i + 1, total - 1))

  const progress = total > 1 ? activeIndex / (total - 1) : 0

  return (
    <section
      id="masterpieces"
      ref={root}
      className="
        relative w-full overflow-hidden
        mt-0 pb-0 pt-6
        md:mt-[100px] md:py-16 md:pb-20
        xl:mt-[100px] xl:pt-16 xl:pb-20
      "
      style={{ color: INK }}
    >
      <div
        className="
          mx-auto w-full
          px-6 md:px-12 lg:px-16
          xl:pl-[80px] xl:pr-[80px]
        "
      >
        {/* ── Header row: heading + Visit Showroom CTA ── */}
        <div
          className="
            mb-8 md:mb-12
            flex flex-col gap-6 md:flex-row md:items-center md:justify-between
          "
        >
          <h2
            data-mp-heading
            className="
              font-[family-name:var(--font-sans)] uppercase font-thin
              text-2xl md:text-[28px] lg:text-[34px]
              xl:text-[36px]
              xl:!leading-none
            "
            style={{ letterSpacing: '0.02em', color: INK }}
          >
            Masterpieces Available For Acquisition
          </h2>

          <div data-mp-cta className="md:shrink-0">
            <OutlinedCTA label="Visit Showroom" href="#" />
          </div>
        </div>

        {/* ── Carousel viewport ── */}
        <div
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Masterpieces available for acquisition"
          onKeyDown={onKeyDown}
          className="
            relative w-full select-none cursor-grab outline-none
            -mx-6 md:-mx-12 lg:-mx-16 xl:-mx-[80px]
            px-0
          "
        >
          {/*
            Negative side margins above let the track bleed to the section edges
            while the inner padding stays for headings; viewport itself is
            `overflow-hidden` (set on the section), so peeking cards clip cleanly.
          */}
          <div
            ref={trackRef}
            className="
              flex items-stretch
              gap-[3px] md:gap-8 xl:gap-10
              will-change-transform
              touch-pan-y
            "
          >
            {SLIDES.map((p, i) => {
              const isActive = i === activeIndex
              return (
                <article
                  key={`${p.model}-${i}`}
                  ref={(el) => { cardsRef.current[i] = el }}
                  data-mp-card
                  data-active={isActive || undefined}
                  onClick={() => !isActive && setActiveIndex(i)}
                  className="
                    shrink-0 origin-center flex flex-col
                    w-[82vw] sm:w-[68vw] md:w-[460px] lg:w-[540px] xl:w-[620px]
                  "
                  style={{ opacity: isActive ? 1 : 0.45 }}
                  aria-roledescription="slide"
                  aria-label={`${p.brand} ${p.model}, ${formatPrice(p.price)}`}
                  aria-hidden={!isActive}
                >
                  {/* Product photo */}
                  <div
                    className="
                      relative w-full overflow-hidden rounded-[10px]
                      aspect-[4/3]
                      pointer-events-none
                    "
                  >
                    <img
                      src={p.img}
                      alt={p.alt}
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>

                  {/* Info row — different presentation for active vs inactive */}
                  <div className="mt-5 flex items-end justify-between gap-4">
                    {/* LEFT side: brand label (inactive) + model */}
                    <div className="min-w-0">
                      {!isActive && (
                        <p
                          className="uppercase mb-1"
                          style={{
                            fontSize:      '0.65rem',
                            letterSpacing: '0.18em',
                            color:         MUTED,
                          }}
                        >
                          {p.brand}
                        </p>
                      )}
                      <h3
                        className="
                          font-[family-name:var(--font-sans)] uppercase font-thin
                          truncate
                        "
                        style={{
                          fontSize:      isActive ? 'clamp(1.125rem, 1.6vw, 1.5rem)' : '1rem',
                          letterSpacing: '0.02em',
                          color:         INK,
                          lineHeight:    1.2,
                        }}
                      >
                        {p.model}
                      </h3>
                    </div>

                    {/* RIGHT side: price. Active state appends divider + See Details CTA. */}
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <p
                          style={{
                            fontSize:      isActive ? 'clamp(1rem, 1.4vw, 1.25rem)' : '0.95rem',
                            color:         INK,
                            lineHeight:    1.1,
                          }}
                        >
                          {formatPrice(p.price)}
                        </p>
                      </div>

                      {isActive && (
                        <>
                          <span
                            aria-hidden
                            className="block h-6 w-px"
                            style={{ background: 'rgba(10,10,10,0.25)' }}
                          />
                          <a
                            href="#"
                            className="
                              inline-flex items-center gap-2 border px-3 py-2
                              transition-colors duration-300
                            "
                            style={{
                              fontSize:      '0.65rem',
                              letterSpacing: '0.18em',
                              fontWeight:    500,
                              borderColor:   'rgba(10,10,10,0.45)',
                              color:         INK,
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.borderColor = COPPER)}
                            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(10,10,10,0.45)')}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="uppercase">See Details</span>
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* ── Bottom controls: arrow buttons + progress bar ── */}
        <div
          data-mp-controls
          className="
            mt-10 md:mt-12 xl:mt-14
            flex items-center justify-end gap-6
          "
        >
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goPrev}
            disabled={activeIndex === 0}
            className="
              inline-flex h-10 w-10 items-center justify-center
              transition-opacity duration-200
              disabled:opacity-30
              hover:opacity-70
            "
            style={{ color: INK }}
          >
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
              <path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M1 7H22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next slide"
            onClick={goNext}
            disabled={activeIndex === total - 1}
            className="
              inline-flex h-10 w-10 items-center justify-center
              transition-opacity duration-200
              disabled:opacity-30
              hover:opacity-70
            "
            style={{ color: INK }}
          >
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
              <path d="M15 1L21 7L15 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 7H0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>

          <div className="relative ml-2 h-px w-32 md:w-44 xl:w-52" style={{ background: 'rgba(10,10,10,0.18)' }}>
            <div
              className="absolute left-0 top-0 h-full transition-[width] duration-500 ease-out"
              style={{ width: `${progress * 100}%`, background: INK }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
