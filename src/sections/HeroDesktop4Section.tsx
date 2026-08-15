import { useEffect, useLayoutEffect, useRef } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { gsap, useGSAP } from '@/lib/register-gsap'

const BG_IMG = '/hero-desktop-4-bg.webp'

type HeroDesktop4Props = {
  /** Plays the entrance once the preloader reveals the page (coordinated by App). */
  play?: boolean
}

/** The bold word cycles through these on a vertical flip. */
const FLIP_WORDS = ['DEVELOPMENT', 'SALES', 'PARTNERS']

/**
 * FlipWord — once `start` is true, vertically rolls through FLIP_WORDS on a loop:
 * current word rolls up & out, the next rolls in from below with a soft blur.
 */
function FlipWord({ start }: { start: boolean }) {
  const inner = useRef<HTMLSpanElement>(null)
  const idx   = useRef(0)

  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = inner.current
    if (!el) return

    let alive = true
    let timer: number
    const HOLD = 2000 // ms each word stays before flipping

    const step = () => {
      if (!alive) return
      const next = (idx.current + 1) % FLIP_WORDS.length
      gsap.timeline({ onComplete: () => { timer = window.setTimeout(step, HOLD) } })
        .to(el, { yPercent: -120, opacity: 0, filter: 'blur(6px)', duration: 0.38, ease: 'power2.in' })
        .add(() => { el.textContent = FLIP_WORDS[next]; idx.current = next })
        .set(el, { yPercent: 120, opacity: 0, filter: 'blur(6px)' })
        .to(el, { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out' })
    }

    timer = window.setTimeout(step, HOLD)
    return () => { alive = false; window.clearTimeout(timer); gsap.killTweensOf(el) }
  }, [start])

  return (
    <span
      data-h4-flip
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
    >
      <span ref={inner} style={{ display: 'inline-block', fontWeight: 500, willChange: 'transform, opacity, filter' }}>
        {FLIP_WORDS[0]}
      </span>
    </span>
  )
}

/**
 * FrostButton — frosted-glass resting state; on hover a white panel expands
 * from the center outward, the label inverts to dark and the button lifts.
 * (Center-out fill — distinct from the left-sweep / bottom-rise / radial used elsewhere.)
 */
function FrostButton({ href, label, className = '' }: { href: string; label: string; className?: string }) {
  const ref  = useRef<HTMLAnchorElement>(null)
  const fill = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (fill.current) gsap.set(fill.current, { scaleX: 0, transformOrigin: 'center center' })
  }, [])

  const enter = () => {
    const btn = ref.current, f = fill.current
    if (!btn || !f) return
    const label = btn.querySelector<HTMLElement>('[data-fb-label]')
    gsap.killTweensOf([f, label, btn])
    gsap.set(f, { transformOrigin: 'center center' })
    gsap.to(f,     { scaleX: 1, duration: 0.45, ease: 'power3.inOut' })
    gsap.to(label, { color: '#0c0b0a', duration: 0.25, delay: 0.12, ease: 'power2.out' })
    gsap.to(btn,   { y: -3, borderColor: 'rgba(255,255,255,0.9)', duration: 0.3, ease: 'power2.out' })
  }

  const leave = () => {
    const btn = ref.current, f = fill.current
    if (!btn || !f) return
    const label = btn.querySelector<HTMLElement>('[data-fb-label]')
    gsap.killTweensOf([f, label, btn])
    gsap.set(f, { transformOrigin: 'center center' })
    gsap.to(f,     { scaleX: 0, duration: 0.4, ease: 'power3.inOut' })
    gsap.to(label, { color: '#ffffff', duration: 0.3, ease: 'power2.out' })
    gsap.to(btn,   { y: 0, borderColor: 'rgba(255,255,255,0.45)', duration: 0.3, ease: 'power2.out' })
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className={`relative inline-flex items-center overflow-hidden text-white ${className}`}
      style={{
        padding:              '1rem 1.6rem',
        fontSize:             'clamp(0.75rem, 1vw, 0.85rem)',
        letterSpacing:        '0.14em',
        fontWeight:           500,
        border:               '1px solid rgba(255,255,255,0.45)',
        background:           'rgba(255,255,255,0.12)',
        backdropFilter:       'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <span ref={fill} aria-hidden className="pointer-events-none absolute inset-0 bg-[var(--color-surface)]" style={{ transformOrigin: 'center center' }} />
      <span data-fb-label className="relative z-10">{label}</span>
    </a>
  )
}

export function HeroDesktop4Section({ play = true }: HeroDesktop4Props) {
  const root  = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      gsap.set(q('[data-h4-nav]'),   { opacity: 0, y: -14 })
      gsap.set(q('[data-h4-label]'), { opacity: 0, x: -20 })
      gsap.set(q('[data-h4-word1]'), { opacity: 0, x: -22, filter: 'blur(16px)' })
      gsap.set(q('[data-h4-flip]'),  { opacity: 0, filter: 'blur(12px)' })
      gsap.set(q('[data-h4-desc]'),  { opacity: 0, x: 20 })
      gsap.set(q('[data-h4-cta]'),   { opacity: 0 })

      if (reduced) {
        gsap.set(q('[data-h4-nav],[data-h4-label],[data-h4-word1],[data-h4-flip],[data-h4-desc],[data-h4-cta]'),
          { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' })
        return
      }

      // Hold the entrance until the preloader reveals the page.
      if (!play) return

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: -8, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to(q('[data-h4-nav]'),   { opacity: 1, y: 0, duration: 0.7 }, 0.15)
        .to(q('[data-h4-label]'), { opacity: 1, x: 0, duration: 0.6 }, 0.40)
        // "Property" — Hero 1 style: blur-in from the left
        .to(q('[data-h4-word1]'), { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.9 }, 0.55)
        // Flip word reveals, then begins cycling
        .to(q('[data-h4-flip]'),  { opacity: 1, filter: 'blur(0px)', duration: 0.6 }, 1.0)
        .to(q('[data-h4-desc]'),  { opacity: 1, x: 0, duration: 0.8 }, 1.05)
        .to(q('[data-h4-cta]'),   { opacity: 1, duration: 0.6 }, 1.35)

    },
    { dependencies: [play], scope: root },
  )

  return (
    <section
      id="hero-desktop-4"
      ref={root}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '560px' }}
    >
      {/* Background with parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src={BG_IMG}
          alt=""
          aria-hidden
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="pointer-events-none absolute w-full select-none object-cover object-center"
          style={{ height: '120%', top: '-10%' }}
        />
      </div>

      {/* Dark gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.10) 45%, rgba(0,0,0,0.60) 100%)' }}
      />

      {/* Teal colour overlay */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden style={{ background: 'rgba(41, 94, 103, 0.34)' }} />

      {/* Navbar */}
      <div
        data-h4-nav
        className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between"
        style={{ padding: '1.5rem 3rem' }}
      >
        <button type="button" aria-label="Open menu" className="flex h-10 w-10 items-center justify-center text-white">
          <svg viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="w-[20px]" style={{ height: 'auto' }}>
            <rect y="0"  width="24" height="1.6" rx="0.8" fill="currentColor" />
            <rect y="8"  width="24" height="1.6" rx="0.8" fill="currentColor" />
            <rect y="16" width="24" height="1.6" rx="0.8" fill="currentColor" />
          </svg>
        </button>

        <a href="#hero-desktop-4" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shrink-0" aria-label="Aureum home">
          <BrandLogo className="h-9 w-auto brightness-0 invert md:h-10" />
        </a>

        <FrostButton href="#contact" label="GET IN TOUCH" className="hidden md:inline-flex" />

        <div className="h-10 w-10 md:hidden" aria-hidden />
      </div>

      {/* Title block — vertically centered on the left */}
      <div
        className="absolute z-20 left-[3rem] md:left-[400px] lg:left-[400px]"
        style={{ top: '47%', transform: 'translateY(-50%)', maxWidth: '92vw' }}
      >
        <p
          data-h4-label
          className="uppercase text-white/70"
          style={{ fontSize: 'clamp(0.58rem, 0.8vw, 0.68rem)', letterSpacing: '0.18em', marginBottom: '0.9rem', paddingLeft: '0.15em' }}
        >
          Opened in 1998
        </p>

        <h1
          className="text-white leading-none"
          style={{ fontSize: 'clamp(1.65rem, 4.875vw, 4.2rem)' }}
        >
          <span data-h4-word1 style={{ fontWeight: 300, display: 'inline-block', willChange: 'transform, opacity, filter' }}>Property</span>{' '}
          <FlipWord start={play} />
        </h1>
      </div>

      {/* Description + dual CTAs — bottom right */}
      <div
        className="absolute z-20 hidden md:flex flex-col items-start"
        style={{ right: 'clamp(1.5rem, 6vw, 5rem)', bottom: 'clamp(2rem, 5vw, 3.5rem)', maxWidth: 'clamp(260px, 52vw, 720px)' }}
      >
        <p
          data-h4-desc
          className="uppercase text-white/85"
          style={{ fontSize: 'clamp(0.58rem, 0.82vw, 0.8rem)', fontWeight: 500, letterSpacing: '0.1em', lineHeight: 1.95, marginBottom: '1.5rem' }}
        >
          Discover a curated collection of the world&apos;s most exquisite timepieces.
          <br />
          For those who understand that true luxury isn&apos;t just worn, it is inherited
        </p>

        <div data-h4-cta className="flex gap-3">
          <FrostButton href="#properties" label="FIND A PROPERTY" />
          <FrostButton href="#sell"       label="SELL WITH US" />
        </div>
      </div>
    </section>
  )
}
