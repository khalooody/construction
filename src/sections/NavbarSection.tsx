import { useRef, useState, useEffect, useLayoutEffect } from 'react'
import { gsap } from '@/lib/register-gsap'

const FONT     = "'Instrument Sans', system-ui, sans-serif"
const LOGO     = '/aureum-logo-dark.webp'
const MENU_IMG = '/blog2-img-1.png'
const GOLD     = '#c9a962'

const DATA = {
  mainLinks:      ['The Collection', 'Our Brands', 'Heritage', 'Events', 'Journal', 'Service', 'Contact'],
  secondaryLinks: ['Master Horologist Workshop', 'Switch to Premium', 'News'],
  address:        ['Premium John Due', 'Baghdad, IRAQ', 'AL-KARADAH'],
}

// ─────────────────────────────────────────────────────────────────────────────
// FlipLink — character-level vertical roll with a gold duplicate layer.
// Enter: original chars roll up + skew, gold chars roll in from below.
// Leave: reverse — gold rolls out bottom, originals snap back right-to-left.
// ─────────────────────────────────────────────────────────────────────────────
function FlipLink({
  label,
  href,
  onClick,
  style,
}: {
  label: string
  href: string
  onClick?: () => void
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  useLayoutEffect(() => {
    if (!ref.current) return
    gsap.set(ref.current.querySelectorAll('[data-cb]'), { yPercent: 115 })
  }, [])

  const onEnter = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    gsap.to(ca, {
      yPercent: -115,
      skewX: -5,
      duration: 0.5,
      stagger: { amount: 0.22 },
      ease: 'power3.inOut',
    })
    gsap.to(cb, {
      yPercent: 0,
      skewX: 0,
      duration: 0.5,
      stagger: { amount: 0.22 },
      ease: 'power3.inOut',
    })
  }

  const onLeave = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    // Reverse right-to-left — letters "fall back" in sequence
    gsap.to(ca, {
      yPercent: 0,
      skewX: 0,
      duration: 0.48,
      stagger: { amount: 0.2, from: 'end' },
      ease: 'power3.inOut',
    })
    gsap.to(cb, {
      yPercent: 115,
      skewX: 5,
      duration: 0.48,
      stagger: { amount: 0.2, from: 'end' },
      ease: 'power3.inOut',
    })
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      data-nav-word
      style={{ ...style, cursor: 'pointer', textDecoration: 'none' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {label.split('').map((ch, i) => {
        const char = ch === ' ' ? ' ' : ch
        return (
          <span
            key={i}
            style={{
              display:       'inline-block',
              overflow:      'hidden',
              position:      'relative',
              verticalAlign: 'bottom',
            }}
          >
            {/* Original character */}
            <span data-ca style={{ display: 'block', willChange: 'transform' }}>
              {char}
            </span>
            {/* Gold duplicate — starts hidden below clip */}
            <span
              data-cb
              style={{
                display:  'block',
                position: 'absolute',
                top:      0,
                left:     0,
                color:    GOLD,
                willChange: 'transform',
              }}
            >
              {char}
            </span>
          </span>
        )
      })}
    </a>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// NavbarSection
// ─────────────────────────────────────────────────────────────────────────────
export function NavbarSection() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const [open, setOpen]   = useState(false)

  // ── Open / close animation ─────────────────────────────────────────
  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return
    const q      = gsap.utils.selector(overlay)
    const words  = q('[data-nav-word]')
    const img    = q('[data-nav-img]')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsap.killTweensOf([overlay, words, img])

    if (open) {
      document.body.style.overflow = 'hidden'
      gsap.set(overlay, { display: 'block', pointerEvents: 'auto' })
      gsap.set(words,   { opacity: 0, filter: 'blur(12px)' })
      gsap.set(img,     { y: '-105%' })

      // Also reset any in-progress flip chars
      gsap.set(overlay.querySelectorAll('[data-ca]'), { yPercent: 0, skewX: 0 })
      gsap.set(overlay.querySelectorAll('[data-cb]'), { yPercent: 115, skewX: 0 })

      if (reduce) {
        gsap.set(overlay, { opacity: 1 })
        gsap.set([words, img], { opacity: 1, y: 0, filter: 'blur(0px)' })
        return
      }

      const tl = gsap.timeline()

      // 1. Overlay snaps in fast
      tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power2.out' })

      // 2. Image slides from top
      tl.to(img, { y: '0%', duration: 0.7, ease: 'power3.out' })

      // 3. All text blur-reveal — main links stagger per link, secondary per word
      tl.to(words,
        { opacity: 1, filter: 'blur(0px)', duration: 0.75, stagger: 0.045, ease: 'power3.out' },
        '-=0.4',
      )
    } else {
      document.body.style.overflow = ''
      if (reduce) { gsap.set(overlay, { display: 'none' }); return }
      gsap.to(overlay, {
        opacity: 0, duration: 0.3, ease: 'power2.in',
        onComplete: () => {
          gsap.set(overlay, { display: 'none', pointerEvents: 'none' })
          gsap.set(words,   { opacity: 0, filter: 'blur(12px)' })
          gsap.set(img,     { y: '-105%' })
          gsap.set(overlay.querySelectorAll('[data-ca]'), { yPercent: 0, skewX: 0 })
          gsap.set(overlay.querySelectorAll('[data-cb]'), { yPercent: 115, skewX: 0 })
        },
      })
    }
  }, [open])

  // ── Esc to close ──────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [])

  return (
    <>
      {/* ── Fixed top bar ── */}
      <div
        className="fixed left-0 top-0 z-[60] flex w-full items-center justify-between"
        style={{ padding: 'clamp(1rem, 2vw, 1.6rem) clamp(1.5rem, 4vw, 3rem)' }}
      >
        <a href="#" aria-label="Aureum home">
          <img src={LOGO} alt="Aureum" style={{ height: 'clamp(34px, 4vw, 48px)', width: 'auto' }} />
        </a>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="inline-flex items-center justify-center transition-transform duration-300 hover:scale-105"
          style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#1A1A1A', border: 'none', cursor: 'pointer' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <line x1="3" y1="8" x2="21" y2="8" />
            <line x1="3" y1="16" x2="21" y2="16" />
          </svg>
        </button>
      </div>

      {/* ── Full-screen overlay menu ── */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[70]"
        style={{ display: 'none', opacity: 0 }}
      >
        {/* Grayscale image — desktop left third, slides in from top */}
        <div
          data-nav-img
          className="absolute left-0 top-0 hidden h-full md:block"
          style={{ width: '34%', overflow: 'hidden' }}
        >
          <img
            src={MENU_IMG}
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
            style={{ filter: 'grayscale(100%) contrast(1.05)' }}
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Menu panel — black on mobile, light on desktop */}
        <div
          className="absolute inset-0 flex flex-col bg-[#0a0a0a] text-white md:left-[34%] md:bg-[#f4f4f2] md:text-[#1A1A1A]"
          style={{ padding: 'clamp(5.5rem, 9vw, 7rem) clamp(1.5rem, 5vw, 6rem) clamp(2rem, 4vw, 3.5rem)' }}
        >
          {/* Logo */}
          <a
            href="#"
            aria-label="Aureum home"
            className="absolute"
            style={{ top: 'clamp(1.2rem, 2vw, 1.6rem)', left: 'clamp(1.5rem, 5vw, 6rem)' }}
          >
            <img
              src={LOGO}
              alt="Aureum"
              style={{ height: 'clamp(34px, 4vw, 48px)', width: 'auto' }}
              className="brightness-0 invert md:brightness-100 md:invert-0"
            />
          </a>

          {/* Close button */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute inline-flex items-center justify-center transition-transform duration-300 hover:rotate-90"
            style={{
              top: 'clamp(1.2rem, 2vw, 1.6rem)', right: 'clamp(1.5rem, 4vw, 3rem)',
              width: '48px', height: '48px', borderRadius: '50%', background: '#1A1A1A', border: 'none', cursor: 'pointer',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>

          {/* Main links — character flip on hover */}
          <nav className="flex flex-col" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
            {DATA.mainLinks.map((link, i) => (
              <FlipLink
                key={i}
                label={link}
                href="#"
                onClick={() => setOpen(false)}
                style={{
                  fontFamily:    FONT,
                  fontSize:      'clamp(1.5rem, 2.4vw, 2.3rem)',
                  fontWeight:    400,
                  letterSpacing: '0.01em',
                  textTransform: 'uppercase',
                  color:         'inherit',
                  lineHeight:    1.75,
                }}
              />
            ))}
          </nav>

          {/* Secondary links — character flip on hover */}
          <div className="flex flex-col" style={{ gap: '0.5rem' }}>
            {DATA.secondaryLinks.map((link, i) => (
              // Opacity wrapper: GSAP never targets this element, so muted look persists
              <div key={i} style={{ opacity: 0.7 }}>
                <FlipLink
                  label={link}
                  href="#"
                  onClick={() => setOpen(false)}
                  style={{
                    fontFamily:    FONT,
                    fontSize:      'clamp(0.78rem, 1vw, 0.92rem)',
                    fontWeight:    500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color:         'inherit',
                    lineHeight:    1.8,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Address — word-by-word blur reveal */}
          <div
            className="mt-10 md:absolute md:mt-0"
            style={{ bottom: 'clamp(2rem, 4vw, 3.5rem)', right: 'clamp(1.5rem, 5vw, 6rem)' }}
          >
            {DATA.address.map((line, i) => (
              <p
                key={i}
                style={{
                  fontFamily: FONT,
                  fontSize:   'clamp(0.76rem, 0.95vw, 0.88rem)',
                  color:      'inherit',
                  opacity:    0.7,
                  margin:     0,
                  lineHeight: 1.55,
                }}
              >
                {line.split(' ').map((word, wi) => (
                  <span key={wi} data-nav-word className="inline-block" style={{ willChange: 'opacity, filter' }}>
                    {word}{wi < line.split(' ').length - 1 ? ' ' : ''}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
