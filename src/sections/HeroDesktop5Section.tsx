import { useLayoutEffect, useRef } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { gsap, useGSAP } from '@/lib/register-gsap'

const BG_IMG = '/hero-desktop-5-bg.jpg'

type HeroDesktop5Props = {
  /** Plays the entrance once the preloader reveals the page (coordinated by App). */
  play?: boolean
}

const NAV_LINKS = [
  { href: '#events',  label: 'Events'  },
  { href: '#journal', label: 'Journal' },
  { href: '#service', label: 'Service' },
  { href: '#blog',    label: 'Blog'    },
  { href: '#faq',     label: 'Faq'     },
  { href: '#contact', label: 'Contact' },
]

/**
 * NavLink — same as Hero 3: on hover the whole word flips vertically (original
 * rolls up, a duplicate rolls in from below) and a small white dot pops in beside it.
 */
function NavLink({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.set(el.querySelector('[data-word-b]'), { yPercent: 100 })
    gsap.set(el.querySelector('[data-dot]'),    { scale: 0, opacity: 0 })
  }, [])

  const onEnter = () => {
    const el = ref.current
    if (!el) return
    const a = el.querySelector('[data-word-a]')
    const b = el.querySelector('[data-word-b]')
    const dot = el.querySelector('[data-dot]')
    gsap.killTweensOf([a, b, dot])
    gsap.to(a,   { yPercent: -100, duration: 0.45, ease: 'power3.inOut' })
    gsap.to(b,   { yPercent: 0,    duration: 0.45, ease: 'power3.inOut' })
    gsap.to(dot, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2.5)' })
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    const a = el.querySelector('[data-word-a]')
    const b = el.querySelector('[data-word-b]')
    const dot = el.querySelector('[data-dot]')
    gsap.killTweensOf([a, b, dot])
    gsap.to(a,   { yPercent: 0,   duration: 0.45, ease: 'power3.inOut' })
    gsap.to(b,   { yPercent: 100, duration: 0.45, ease: 'power3.inOut' })
    gsap.to(dot, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' })
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative inline-flex items-center text-white/85 transition-colors duration-200 hover:text-white"
      style={{ fontSize: '0.95rem', letterSpacing: '0.05em', fontWeight: 400, textDecoration: 'none' }}
    >
      <span
        data-dot
        aria-hidden
        className="inline-block rounded-full bg-[var(--color-surface)]"
        style={{ width: '5px', height: '5px', marginRight: '9px' }}
      />
      <span className="relative inline-block overflow-hidden" style={{ verticalAlign: 'bottom', lineHeight: 1.25 }}>
        <span data-word-a className="block" style={{ willChange: 'transform' }}>{label}</span>
        <span data-word-b className="absolute left-0 top-0 block" style={{ willChange: 'transform' }}>{label}</span>
      </span>
    </a>
  )
}

/** FlipText — whole-word vertical flip on hover (no dot); for the utility-bar links. */
function FlipText({ href, label, className, style }: { href: string; label: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLAnchorElement>(null)

  useLayoutEffect(() => {
    gsap.set(ref.current?.querySelector('[data-ft-b]') ?? [], { yPercent: 100 })
  }, [])

  const onEnter = () => {
    const el = ref.current
    if (!el) return
    const a = el.querySelector('[data-ft-a]')
    const b = el.querySelector('[data-ft-b]')
    gsap.killTweensOf([a, b])
    gsap.to(a, { yPercent: -100, duration: 0.42, ease: 'power3.inOut' })
    gsap.to(b, { yPercent: 0,    duration: 0.42, ease: 'power3.inOut' })
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    const a = el.querySelector('[data-ft-a]')
    const b = el.querySelector('[data-ft-b]')
    gsap.killTweensOf([a, b])
    gsap.to(a, { yPercent: 0,   duration: 0.42, ease: 'power3.inOut' })
    gsap.to(b, { yPercent: 100, duration: 0.42, ease: 'power3.inOut' })
  }

  return (
    <a ref={ref} href={href} onMouseEnter={onEnter} onMouseLeave={onLeave} className={className} style={{ ...style, textDecoration: 'none' }}>
      <span className="relative inline-block overflow-hidden" style={{ verticalAlign: 'bottom', lineHeight: 1.4 }}>
        <span data-ft-a className="block" style={{ willChange: 'transform' }}>{label}</span>
        <span data-ft-b className="absolute left-0 top-0 block" style={{ willChange: 'transform' }}>{label}</span>
      </span>
    </a>
  )
}

/**
 * HotelsButton — per-letter vertical flip cascade on hover: each character rolls
 * up while a duplicate rolls in from below (staggered), and the pill brightens
 * and lifts. Distinct from the fills/sweeps used in the other heroes.
 */
function HotelsButton() {
  const ref = useRef<HTMLAnchorElement>(null)
  const label = 'EXPLORE OUR HOTELS'

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.set(el.querySelectorAll('[data-hb-b]'), { yPercent: 110 })
  }, [])

  const onEnter = () => {
    const el = ref.current
    if (!el) return
    const a = el.querySelectorAll('[data-hb-a]')
    const b = el.querySelectorAll('[data-hb-b]')
    gsap.killTweensOf([a, b, el])
    gsap.to(a, { yPercent: -110, duration: 0.45, ease: 'power3.inOut', stagger: { amount: 0.25 } })
    gsap.to(b, { yPercent: 0,    duration: 0.45, ease: 'power3.inOut', stagger: { amount: 0.25 } })
    gsap.to(el, { y: -3, scale: 1.04, backgroundColor: '#d68a45', duration: 0.35, ease: 'power2.out' })
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    const a = el.querySelectorAll('[data-hb-a]')
    const b = el.querySelectorAll('[data-hb-b]')
    gsap.killTweensOf([a, b, el])
    gsap.to(a, { yPercent: 0,   duration: 0.45, ease: 'power3.inOut', stagger: { amount: 0.2, from: 'end' } })
    gsap.to(b, { yPercent: 110, duration: 0.45, ease: 'power3.inOut', stagger: { amount: 0.2, from: 'end' } })
    gsap.to(el, { y: 0, scale: 1, backgroundColor: '#C47B3A', duration: 0.35, ease: 'power2.out' })
  }

  return (
    <a
      ref={ref}
      data-h5-cta
      href="#hotels"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="mt-8 inline-flex items-center rounded-full px-8 py-3.5 font-medium text-white"
      style={{ background: '#C47B3A', fontSize: 'clamp(0.62rem, 0.9vw, 0.72rem)', letterSpacing: '0.14em', willChange: 'transform' }}
    >
      {label.split('').map((ch, i) => (
        <span key={i} className="relative inline-block overflow-hidden" style={{ verticalAlign: 'bottom', lineHeight: 1.3 }}>
          <span data-hb-a className="block" style={{ willChange: 'transform' }}>{ch === ' ' ? ' ' : ch}</span>
          <span data-hb-b className="absolute left-0 top-0 block" style={{ willChange: 'transform' }}>{ch === ' ' ? ' ' : ch}</span>
        </span>
      ))}
    </a>
  )
}

export function HeroDesktop5Section({ play = true }: HeroDesktop5Props) {
  const root  = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      gsap.set(q('[data-h5-utility]'),  { opacity: 0, y: -10 })
      gsap.set(q('[data-h5-nav]'),      { opacity: 0, y: -14 })
      gsap.set(q('[data-h5-headline]'), { opacity: 0, filter: 'blur(16px)', letterSpacing: '0.6em' })
      gsap.set(q('[data-h5-cta]'),      { opacity: 0, y: 16 })

      if (reduced) {
        gsap.set(q('[data-h5-utility],[data-h5-nav],[data-h5-cta]'), { opacity: 1, y: 0 })
        gsap.set(q('[data-h5-headline]'), { opacity: 1, filter: 'blur(0px)', letterSpacing: '0.08em' })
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
        .to(q('[data-h5-utility]'),  { opacity: 1, y: 0, duration: 0.6 }, 0.10)
        .to(q('[data-h5-nav]'),      { opacity: 1, y: 0, duration: 0.7 }, 0.25)
        // Headline — deblur while the wide letter-spacing shrinks together
        .to(q('[data-h5-headline]'), { opacity: 1, filter: 'blur(0px)', letterSpacing: '0.08em', duration: 1.3 }, 0.55)
        .to(q('[data-h5-cta]'),      { opacity: 1, y: 0, duration: 0.7 }, 1.15)

    },
    { dependencies: [play], scope: root },
  )

  return (
    <section
      id="hero-desktop-5"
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

      {/* Warm dark overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden style={{ background: 'rgba(28, 14, 4, 0.58)' }} />

      {/* Header: utility bar + nav row */}
      <header className="absolute left-0 right-0 top-0 z-30">

        {/* Row 1 — utility bar */}
        <div
          data-h5-utility
          className="flex items-center justify-between"
          style={{ padding: '0.95rem 3.5rem', borderBottom: '1px solid rgba(255,255,255,0.14)' }}
        >
          <FlipText
            href="#newsletter"
            label="Newsletter Signup"
            className="text-white/70 transition-colors duration-200 hover:text-white"
            style={{ fontSize: '0.74rem', letterSpacing: '0.04em' }}
          />

          <a href="#hero-desktop-5" className="absolute left-1/2 -translate-x-1/2" aria-label="Aureum home">
            <BrandLogo className="h-8 w-auto brightness-0 invert md:h-9" />
          </a>

          <FlipText
            href="#language"
            label="English"
            className="text-white/70 transition-colors duration-200 hover:text-white"
            style={{ fontSize: '0.74rem', letterSpacing: '0.04em' }}
          />
        </div>

        {/* Row 2 — main nav links (roomier vertical space) */}
        <nav
          data-h5-nav
          className="hidden md:flex items-center justify-between"
          style={{ padding: '1.5rem 3.5rem' }}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <NavLink key={href} href={href} label={label} />
          ))}
        </nav>
      </header>

      {/* Centered hero copy */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6">
        <h1
          data-h5-headline
          className="text-center font-medium uppercase text-white"
          style={{ fontSize: 'clamp(2.4rem, 6.5vw, 5.6rem)', letterSpacing: '0.08em', lineHeight: 1.05, willChange: 'filter, letter-spacing, opacity' }}
        >
          Luxury Lifestyle
        </h1>

        <HotelsButton />
      </div>
    </section>
  )
}
