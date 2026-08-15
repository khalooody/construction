import { useLayoutEffect, useRef } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { gsap, useGSAP } from '@/lib/register-gsap'

const BG_IMG = '/hero-desktop-3-bg.png'

type HeroDesktop3Props = {
  /** Plays the entrance once the preloader reveals the page (coordinated by App). */
  play?: boolean
}

const NAV_LINKS = [
  { href: '#events',  label: 'Events'  },
  { href: '#journal', label: 'Journal' },
  { href: '#service', label: 'Service' },
  { href: '#contact', label: 'Contact' },
]

/**
 * NavLink — on hover the whole word flips vertically (original rolls up, a
 * duplicate rolls in from below) and a small white dot pops in beside it.
 */
function NavLink({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null)

  // Initial hidden states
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
      data-h3-navitem
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative inline-flex items-center text-white/90 transition-colors duration-200 hover:text-white"
      style={{ fontSize: '0.8rem', letterSpacing: '0.06em', fontWeight: 400, textDecoration: 'none' }}
    >
      {/* White dot — reserves layout space, scales in on hover */}
      <span
        data-dot
        aria-hidden
        className="inline-block rounded-full bg-[var(--color-surface)]"
        style={{ width: '5px', height: '5px', marginRight: '8px' }}
      />
      {/* Word flip — original rolls up, duplicate rolls in from below */}
      <span className="relative inline-block overflow-hidden" style={{ verticalAlign: 'bottom', lineHeight: 1.25 }}>
        <span data-word-a className="block" style={{ willChange: 'transform' }}>{label}</span>
        <span data-word-b className="absolute left-0 top-0 block" style={{ willChange: 'transform' }}>{label}</span>
      </span>
    </a>
  )
}

export function HeroDesktop3Section({ play = true }: HeroDesktop3Props) {
  const root  = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLImageElement>(null)

  // VISIT OUR HOTEL — white fill rises from bottom (Hero 2 GET IN TOUCH style)
  const visitRef     = useRef<HTMLAnchorElement>(null)
  const visitFillRef = useRef<HTMLSpanElement>(null)

  // EXPLORE THE COLLECTION — gold sweep from left (Hero 1 style)
  const colRef  = useRef<HTMLAnchorElement>(null)
  const colFill = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (visitFillRef.current) gsap.set(visitFillRef.current, { scaleY: 0, transformOrigin: 'bottom center' })
    if (colFill.current)      gsap.set(colFill.current,      { scaleX: 0, transformOrigin: 'left center' })
  }, [])

  // ── VISIT OUR HOTEL — fill rises from bottom, text inverts ─────────────────
  const visitEnter = () => {
    const fill = visitFillRef.current, btn = visitRef.current
    if (!fill || !btn) return
    const label = btn.querySelector<HTMLElement>('[data-visit-label]')
    gsap.killTweensOf([fill, label, btn])
    gsap.set(fill, { transformOrigin: 'bottom center' })
    gsap.to(fill,  { scaleY: 1, duration: 0.4, ease: 'power3.out' })
    gsap.to(btn,   { borderColor: 'rgba(255,255,255,1)', duration: 0.3 })
    gsap.to(label, { color: '#0c0b0a', duration: 0.25, delay: 0.1, ease: 'power2.out' })
  }
  const visitLeave = () => {
    const fill = visitFillRef.current, btn = visitRef.current
    if (!fill || !btn) return
    const label = btn.querySelector<HTMLElement>('[data-visit-label]')
    gsap.killTweensOf([fill, label, btn])
    gsap.set(fill, { transformOrigin: 'bottom center' })
    gsap.to(fill,  { scaleY: 0, duration: 0.35, ease: 'power3.inOut' })
    gsap.to(btn,   { borderColor: 'rgba(255,255,255,0.5)', duration: 0.3 })
    gsap.to(label, { color: '#ffffff', duration: 0.3, ease: 'power2.out' })
  }

  // ── EXPLORE THE COLLECTION — gold sweep left→right + arrow kick (Hero 1) ───
  const colEnter = () => {
    const fill = colFill.current, btn = colRef.current
    if (!fill || !btn) return
    const arrow = btn.querySelector<SVGElement>('[data-btn-arrow]')
    const label = btn.querySelector<HTMLElement>('[data-btn-label]')
    gsap.killTweensOf([fill, arrow, label, btn])
    gsap.set(fill, { transformOrigin: 'left center' })
    gsap.to(fill,  { scaleX: 1, duration: 0.5, ease: 'power3.inOut' })
    gsap.to(btn,   { borderColor: 'rgba(201,169,98,1)', duration: 0.25, ease: 'power2.out' })
    gsap.to(label, { color: '#0c0b0a', duration: 0.25, delay: 0.12, ease: 'power2.out' })
    gsap.to(arrow, { x: 8, duration: 0.22, ease: 'power3.out', delay: 0.1 })
    gsap.to(arrow, { x: 3, duration: 0.35, ease: 'power3.out', delay: 0.32, color: '#0c0b0a' })
  }
  const colLeave = () => {
    const fill = colFill.current, btn = colRef.current
    if (!fill || !btn) return
    const arrow = btn.querySelector<SVGElement>('[data-btn-arrow]')
    const label = btn.querySelector<HTMLElement>('[data-btn-label]')
    gsap.killTweensOf([fill, arrow, label, btn])
    gsap.set(fill, { transformOrigin: 'right center' })
    gsap.to(fill,  { scaleX: 0, duration: 0.42, ease: 'power3.inOut' })
    gsap.to(btn,   { borderColor: 'rgba(255,255,255,0.6)', duration: 0.3, ease: 'power2.out' })
    gsap.to(label, { color: '#ffffff', duration: 0.3, ease: 'power2.out' })
    gsap.to(arrow, { x: 0, color: '#ffffff', duration: 0.35, ease: 'power3.out' })
  }

  // ── Entrance timeline ─────────────────────────────────────────────────────
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      gsap.set(q('[data-h3-navitem]'), { opacity: 0, filter: 'blur(12px)', x: -20 })
      gsap.set(q('[data-h3-headline]'),{ opacity: 0, filter: 'blur(14px)', y: -34 })
      gsap.set(q('[data-h3-sub]'),     { opacity: 0, filter: 'blur(12px)', y: -24 })
      gsap.set(q('[data-h3-cta]'),     { opacity: 0 })

      if (reduced) {
        gsap.set(q('[data-h3-navitem],[data-h3-headline],[data-h3-sub],[data-h3-cta]'), { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' })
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
        // Menu bar items blur-reveal from left
        .to(q('[data-h3-navitem]'),  { opacity: 1, filter: 'blur(0px)', x: 0, duration: 0.7, stagger: 0.08 }, 0.15)
        // Headline + sub deblur as whole blocks, dropping in from the top
        .to(q('[data-h3-headline]'), { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.9 }, 0.5)
        .to(q('[data-h3-sub]'),      { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.8 }, 0.85)
        .to(q('[data-h3-cta]'),      { opacity: 1, duration: 0.6 }, 1.2)

    },
    { dependencies: [play], scope: root },
  )

  return (
    <section
      id="hero-desktop-3"
      ref={root}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '560px' }}
    >
      {/* Background */}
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

      {/* Dark overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.25) 100%)' }}
      />

      {/* Navbar */}
      <div
        className="absolute left-0 right-0 top-0 z-30 flex items-center"
        style={{ padding: '1.5rem 3rem', borderBottom: '1px solid rgba(255,255,255,0.18)' }}
      >
        {/* Left — logo */}
        <a href="#hero-desktop-3" aria-label="Aureum home" data-h3-navitem className="shrink-0">
          <BrandLogo className="h-9 w-auto brightness-0 invert md:h-10" />
        </a>

        {/* Center — nav links */}
        <nav className="hidden flex-1 md:flex items-center justify-center gap-10">
          {NAV_LINKS.map(({ href, label }) => (
            <NavLink key={href} href={href} label={label} />
          ))}
        </nav>

        {/* Right — VISIT OUR HOTEL (frosted + fill rises) */}
        <a
          ref={visitRef}
          href="#hotels"
          data-h3-navitem
          onMouseEnter={visitEnter}
          onMouseLeave={visitLeave}
          className="relative hidden md:inline-flex items-center overflow-hidden rounded-full px-5 py-2 text-white"
          style={{
            fontSize: '0.72rem', letterSpacing: '0.1em', fontWeight: 500,
            border: '1px solid rgba(255,255,255,0.5)',
            background: 'rgba(255,255,255,0.14)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <span
            ref={visitFillRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[var(--color-surface)]"
            style={{ transformOrigin: 'bottom center' }}
          />
          <span data-visit-label className="relative z-10">VISIT OUR HOTEL</span>
        </a>

        {/* Mobile — menu icon */}
        <button
          type="button"
          aria-label="Open menu"
          className="ml-auto flex h-10 w-10 items-center justify-center text-white md:hidden"
        >
          <svg viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="w-[18px]" style={{ height: 'auto', aspectRatio: '11/6' }}>
            <rect x="0" y="1" width="11" height="1" fill="currentColor" />
            <rect x="0" y="4" width="11" height="1" fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* Hero copy — left aligned */}
      <div
        className="absolute z-20 flex flex-col justify-center"
        style={{ left: 'clamp(1.5rem, 6vw, 7rem)', right: 'clamp(1.5rem, 6vw, 7rem)', top: '50%', transform: 'translateY(-50%)', maxWidth: 'clamp(280px, 80vw, 1150px)' }}
      >
        <h1
          data-h3-headline
          className="font-medium uppercase text-white"
          style={{ fontSize: 'clamp(2.4rem, 7vw, 6rem)', letterSpacing: '0.04em', lineHeight: 1.05, willChange: 'opacity, filter, transform' }}
        >
          Luxury Lifestyle
        </h1>

        <p
          data-h3-sub
          className="uppercase text-white/75"
          style={{ marginTop: '1.1em', fontSize: 'clamp(0.65rem, 1.2vw, 0.8rem)', lineHeight: 1.85, letterSpacing: '0.14em', maxWidth: '760px', willChange: 'opacity, filter, transform' }}
        >
          Discover a curated collection of the world&apos;s most exquisite timepieces.
          <br />
          For those who understand that true luxury isn&apos;t just worn, it is inherited
        </p>

        {/* CTA — Explore the Collection (gold sweep, Hero 1) */}
        <div data-h3-cta style={{ marginTop: '2em' }}>
          <a
            ref={colRef}
            href="#featured"
            onMouseEnter={colEnter}
            onMouseLeave={colLeave}
            className="relative inline-flex items-center gap-3 overflow-hidden px-5 py-3 text-white"
            style={{
              fontSize:             'clamp(0.65rem, 0.9vw, 0.75rem)',
              letterSpacing:        '0.2em',
              fontWeight:           500,
              border:               '1px solid rgba(255,255,255,0.6)',
              background:           'rgba(10,10,10,0.35)',
              backdropFilter:       'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <span
              ref={colFill}
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: 'var(--color-accent)', transformOrigin: 'left center' }}
            />
            <span data-btn-label className="relative z-10 uppercase">Explore the Collection</span>
            <svg
              data-btn-arrow
              className="relative z-10 shrink-0"
              width="13" height="13" viewBox="0 0 13 13"
              fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden
            >
              <path d="M12.9208 6.26503C12.8705 6.13556 12.7951 6.01729 12.699 5.91698L7.41904 0.643549C7.32058 0.545211 7.20369 0.467206 7.07504 0.413986C6.9464 0.360766 6.80852 0.333374 6.66928 0.333374C6.38807 0.333374 6.11837 0.444947 5.91952 0.643549C5.82106 0.741886 5.74296 0.85863 5.68968 0.987114C5.63639 1.1156 5.60896 1.25331 5.60896 1.39238C5.60896 1.67324 5.72068 1.9426 5.91952 2.1412L9.4043 5.61112H1.38931C1.10924 5.61112 0.840644 5.72224 0.642607 5.92003C0.444569 6.11782 0.333313 6.38609 0.333313 6.66581C0.333313 6.94553 0.444569 7.21379 0.642607 7.41158C0.840644 7.60938 1.10924 7.72049 1.38931 7.72049H9.4043L5.91952 11.1904C5.82055 11.2885 5.74199 11.4051 5.68838 11.5336C5.63476 11.6622 5.60716 11.8 5.60716 11.9392C5.60716 12.0785 5.63476 12.2163 5.68838 12.3448C5.74199 12.4734 5.82055 12.59 5.91952 12.6881C6.01769 12.7869 6.13449 12.8654 6.26317 12.9189C6.39185 12.9725 6.52988 13 6.66928 13C6.80868 13 6.94671 12.9725 7.07539 12.9189C7.20407 12.8654 7.32087 12.7869 7.41904 12.6881L12.699 7.41464C12.7951 7.31433 12.8705 7.19605 12.9208 7.06659C13.0264 6.80981 13.0264 6.5218 12.9208 6.26503Z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
