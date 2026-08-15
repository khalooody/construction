import { useRef, useState, useEffect, useLayoutEffect } from 'react'
import { gsap } from '@/lib/register-gsap'

const FONT      = "'Instrument Sans', system-ui, sans-serif"
const LOGO_DARK = '/aureum-logo-dark.webp'
const LOGO      = '/aureum-logo.webp'
const GOLD      = '#c9a962'

const NAV = ['Services', 'Insights', 'Contacts']

const PANEL = {
  image: '/features3-movement.png',
  columns: [
    ['Heritage', 'Events', 'Journal'],   // items 1, 2, 3
    ['Service', 'Contact'],               // items 4, 5
  ],
  cards: [
    { title: 'Accessories',     img: '/credit-6-img-2.png',         cta: 'Discover' }, // 6, 8
    { title: 'Find a retailer', img: '/care-master-horologist.png', cta: 'Discover' }, // 7, 9
  ],
}

const DATA = { retailer: 'Find a Retailer' }
const MOBILE_LINKS = [...NAV, 'Heritage', 'Events', 'Journal', 'Service', 'Contact', 'Find a Retailer']

// ── FlipLink ─────────────────────────────────────────────────────────────────
// Character-level vertical roll with a gold duplicate layer.
// isMobile controls which data-attr is used for the blur-reveal selector.
// ─────────────────────────────────────────────────────────────────────────────
function FlipLink({
  label, href, onClick, style, className, isMobile = false,
}: {
  label: string
  href: string
  onClick?: () => void
  style?: React.CSSProperties
  className?: string
  isMobile?: boolean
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
    gsap.to(ca, { yPercent: -115, skewX: -5, duration: 0.5, stagger: { amount: 0.22 }, ease: 'power3.inOut' })
    gsap.to(cb, { yPercent: 0,    skewX:  0, duration: 0.5, stagger: { amount: 0.22 }, ease: 'power3.inOut' })
  }

  const onLeave = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    gsap.to(ca, { yPercent: 0,   skewX:  0, duration: 0.48, stagger: { amount: 0.2, from: 'end' }, ease: 'power3.inOut' })
    gsap.to(cb, { yPercent: 115, skewX:  5, duration: 0.48, stagger: { amount: 0.2, from: 'end' }, ease: 'power3.inOut' })
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      data-nav2-word={!isMobile ? '' : undefined}
      data-nav2m-word={isMobile ? '' : undefined}
      className={className}
      style={{ ...style, cursor: 'pointer', textDecoration: 'none' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {label.split('').map((ch, i) => (
        <span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', verticalAlign: 'bottom' }}
        >
          <span data-ca style={{ display: 'block', willChange: 'transform' }}>
            {ch === ' ' ? ' ' : ch}
          </span>
          <span data-cb style={{ display: 'block', position: 'absolute', top: 0, left: 0, color: GOLD, willChange: 'transform' }}>
            {ch === ' ' ? ' ' : ch}
          </span>
        </span>
      ))}
    </a>
  )
}

// ── FlipButton — same animation but renders a <button> (for nav triggers) ────
function FlipButton({
  label, onClick, style, className, active = false,
}: {
  label: string
  onClick?: () => void
  style?: React.CSSProperties
  className?: string
  active?: boolean
}) {
  const ref = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    if (!ref.current) return
    gsap.set(ref.current.querySelectorAll('[data-cb]'), { yPercent: 115 })
  }, [])

  const onEnter = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    gsap.to(ca, { yPercent: -115, skewX: -5, duration: 0.5, stagger: { amount: 0.22 }, ease: 'power3.inOut' })
    gsap.to(cb, { yPercent: 0,    skewX:  0, duration: 0.5, stagger: { amount: 0.22 }, ease: 'power3.inOut' })
  }

  const onLeave = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    gsap.to(ca, { yPercent: 0,   skewX:  0, duration: 0.48, stagger: { amount: 0.2, from: 'end' }, ease: 'power3.inOut' })
    gsap.to(cb, { yPercent: 115, skewX:  5, duration: 0.48, stagger: { amount: 0.2, from: 'end' }, ease: 'power3.inOut' })
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={className}
      style={style}
    >
      {label.split('').map((ch, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', verticalAlign: 'bottom' }}>
          <span data-ca style={{ display: 'block', willChange: 'transform' }}>{ch === ' ' ? ' ' : ch}</span>
          <span data-cb style={{ display: 'block', position: 'absolute', top: 0, left: 0, color: GOLD, willChange: 'transform' }}>{ch === ' ' ? ' ' : ch}</span>
        </span>
      ))}
      {/* Chevron outside flip chars — marginLeft keeps it off the label without flex gap */}
      <svg
        width="11" height="11" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden
        style={{ flexShrink: 0, marginLeft: '0.35rem', transform: active ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  )
}

// ── FlipSpan — same animation as a <span> (for text nested inside <a> cards) ─
function FlipSpan({ label, style, className }: { label: string; style?: React.CSSProperties; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (!ref.current) return
    gsap.set(ref.current.querySelectorAll('[data-cb]'), { yPercent: 115 })
  }, [])

  const onEnter = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    gsap.to(ca, { yPercent: -115, skewX: -5, duration: 0.5, stagger: { amount: 0.22 }, ease: 'power3.inOut' })
    gsap.to(cb, { yPercent: 0,    skewX:  0, duration: 0.5, stagger: { amount: 0.22 }, ease: 'power3.inOut' })
  }

  const onLeave = () => {
    const el = ref.current!
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')
    gsap.killTweensOf([ca, cb])
    gsap.to(ca, { yPercent: 0,   skewX:  0, duration: 0.48, stagger: { amount: 0.2, from: 'end' }, ease: 'power3.inOut' })
    gsap.to(cb, { yPercent: 115, skewX:  5, duration: 0.48, stagger: { amount: 0.2, from: 'end' }, ease: 'power3.inOut' })
  }

  return (
    <span
      ref={ref}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={className}
      style={{ ...style, display: 'inline-block' }}
    >
      {label.split('').map((ch, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', verticalAlign: 'bottom' }}>
          <span data-ca style={{ display: 'block', willChange: 'transform' }}>{ch === ' ' ? ' ' : ch}</span>
          <span data-cb style={{ display: 'block', position: 'absolute', top: 0, left: 0, color: GOLD, willChange: 'transform' }}>{ch === ' ' ? ' ' : ch}</span>
        </span>
      ))}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Navbar2Section
// ─────────────────────────────────────────────────────────────────────────────
export function Navbar2Section() {
  const panelRef  = useRef<HTMLDivElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const [active, setActive]       = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  // ── Mega-panel open / close ───────────────────────────────────────────────
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const q      = gsap.utils.selector(panel)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsap.killTweensOf(panel)

    if (active) {
      gsap.set(panel, { display: 'block', pointerEvents: 'auto' })

      // Reset everything to its start state before animating
      const words    = q('[data-nav2-word]')
      const leftImg  = q('[data-n2-img]')
      const cardImgs = q('[data-n2-card-img]')
      const cardMeta = q('[data-n2-card-meta]')

      gsap.set(words,    { opacity: 0, filter: 'blur(12px)' })
      gsap.set(leftImg,  { opacity: 0, filter: 'blur(24px)', scale: 1.04 })
      gsap.set(cardImgs, { opacity: 0, filter: 'blur(18px)' })
      gsap.set(cardMeta, { opacity: 0, y: 12 })
      gsap.set(q('[data-ca]'), { yPercent: 0,   skewX: 0 })
      gsap.set(q('[data-cb]'), { yPercent: 115, skewX: 0 })

      if (reduce) {
        gsap.set(panel,    { opacity: 1, y: 0 })
        gsap.set([words, leftImg, cardImgs, cardMeta], { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 })
        return
      }

      const tl = gsap.timeline()

      // Panel slides down — slower, more deliberate
      tl.fromTo(panel,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
      )

      // Left image blurs in (before items 1–5)
      tl.to(leftImg, {
        opacity: 1, filter: 'blur(0px)', scale: 1,
        duration: 1.0, ease: 'power3.out',
      }, '-=0.2')

      // Items 1–5: text links blur-reveal, staggered in DOM order
      tl.to(words, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.75, stagger: 0.09, ease: 'power3.out',
      }, '-=0.8')

      // Items 6–7: card images blur in
      tl.to(cardImgs, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.85, stagger: 0.12, ease: 'power3.out',
      }, '-=0.3')

      // Items 8–9: card titles + CTAs fade up
      tl.to(cardMeta, {
        opacity: 1, y: 0,
        duration: 0.65, stagger: 0.1, ease: 'power3.out',
      }, '-=0.5')

    } else {
      if (reduce) { gsap.set(panel, { display: 'none' }); return }

      const q2       = gsap.utils.selector(panel)
      const cardImgs = q2('[data-n2-card-img]')
      const leftImg  = q2('[data-n2-img]')
      const words    = q2('[data-nav2-word]')
      const cardMeta = q2('[data-n2-card-meta]')

      gsap.to(panel, {
        opacity: 0, y: -8, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          gsap.set(panel, { display: 'none', pointerEvents: 'none' })
          // Full reset so next open is always clean
          gsap.set(words,    { opacity: 0, filter: 'blur(12px)' })
          gsap.set(leftImg,  { opacity: 0, filter: 'blur(24px)', scale: 1.04 })
          gsap.set(cardImgs, { opacity: 0, filter: 'blur(18px)' })
          gsap.set(cardMeta, { opacity: 0, y: 12 })
          gsap.set(q2('[data-ca]'), { yPercent: 0,   skewX: 0 })
          gsap.set(q2('[data-cb]'), { yPercent: 115, skewX: 0 })
        },
      })
    }
  }, [active])

  // ── Mobile overlay open / close ───────────────────────────────────────────
  useEffect(() => {
    const overlay = mobileRef.current
    if (!overlay) return
    const q      = gsap.utils.selector(overlay)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsap.killTweensOf(overlay)

    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      gsap.set(overlay, { display: 'block', pointerEvents: 'auto' })

      const words = q('[data-nav2m-word]')
      gsap.set(words,          { opacity: 0, filter: 'blur(12px)' })
      gsap.set(q('[data-ca]'), { yPercent: 0,   skewX: 0 })
      gsap.set(q('[data-cb]'), { yPercent: 115, skewX: 0 })

      if (reduce) {
        gsap.set(overlay, { opacity: 1 })
        gsap.set(words, { opacity: 1, filter: 'blur(0px)' })
        return
      }

      const tl = gsap.timeline()
      tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power2.out' })
      tl.to(words, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.75, stagger: 0.045, ease: 'power3.out',
      }, '-=0.05')
    } else {
      document.body.style.overflow = ''
      if (reduce) { gsap.set(overlay, { display: 'none' }); return }

      const q2    = gsap.utils.selector(overlay)
      const words = q2('[data-nav2m-word]')
      gsap.to(overlay, {
        opacity: 0, duration: 0.28, ease: 'power2.in',
        onComplete: () => {
          gsap.set(overlay, { display: 'none', pointerEvents: 'none' })
          gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
          gsap.set(q2('[data-ca]'), { yPercent: 0,   skewX: 0 })
          gsap.set(q2('[data-cb]'), { yPercent: 115, skewX: 0 })
        },
      })
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setActive(null); setMobileOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [])

  return (
    <>
      {/* ── Sticky header + mega panel wrapper ── */}
      <div className="sticky top-0 z-[60]" style={{ overflow: 'visible' }}>
        {/* Top bar */}
        <header
          className="flex w-full items-center justify-between border-b bg-[var(--color-surface)]"
          style={{ borderColor: 'rgba(0,0,0,0.08)', padding: 'clamp(0.8rem, 1.5vw, 1.2rem) clamp(1.5rem, 4vw, 3rem)' }}
        >
          <a href="#" aria-label="Aureum home" className="shrink-0">
            <img src={LOGO_DARK} alt="Aureum" style={{ height: 'clamp(32px, 3.6vw, 44px)', width: 'auto' }} />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center md:flex" style={{ gap: 'clamp(1.5rem, 3vw, 3rem)' }}>
            {NAV.map((item) => {
              const on = active === item
              return (
                <FlipButton
                  key={item}
                  label={item}
                  active={on}
                  onClick={() => setActive(on ? null : item)}
                  className="inline-flex items-center"
                  style={{
                    fontFamily: FONT, fontSize: 'clamp(0.78rem, 0.95vw, 0.9rem)',
                    fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase',
                    color: '#1A1A1A', background: 'transparent', border: 'none', cursor: 'pointer',
                    paddingBottom: '0.25rem',
                    borderBottom: `1px solid ${on ? '#1A1A1A' : 'transparent'}`,
                    transition: 'border-color 0.2s',
                  }}
                />
              )
            })}
          </nav>

          {/* Right — find a retailer (desktop) */}
          <FlipLink
            label={DATA.retailer}
            href="#"
            className="hidden md:inline-block"
            style={{ fontFamily: FONT, fontSize: 'clamp(0.78rem, 0.95vw, 0.9rem)', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#1A1A1A' }}
          />

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="inline-flex items-center justify-center md:hidden"
            style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#1A1A1A', border: 'none', cursor: 'pointer' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
              <line x1="3" y1="8" x2="21" y2="8" />
              <line x1="3" y1="16" x2="21" y2="16" />
            </svg>
          </button>
        </header>

        {/* ── Mega panel (desktop) ── */}
        <div
          ref={panelRef}
          className="absolute left-0 top-full w-full"
          style={{ display: 'none', opacity: 0, background: 'var(--color-surface)', boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
        >
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>

            {/* Left — dark feature image (blurs in before items 1–5) */}
            <div className="relative overflow-hidden" style={{ background: '#0d0d0d', minHeight: 'clamp(360px, 42vw, 560px)' }}>
              <img
                data-n2-img
                src={PANEL.image}
                alt=""
                aria-hidden
                className="h-full w-full object-cover object-center"
                style={{ filter: 'brightness(0.85)' }}
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Right — links + cards */}
            <div className="flex flex-col" style={{ padding: 'clamp(2rem, 4vw, 4rem) clamp(1.5rem, 4vw, 4rem)', gap: '450px' }}>

              {/* Link columns — items 1–5, DOM order = stagger order */}
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.4rem clamp(1.5rem, 4vw, 4rem)' }}>
                {PANEL.columns.map((col, ci) => (
                  <div key={ci} className="flex flex-col">
                    {col.map((link, li) => (
                      <FlipLink
                        key={li}
                        label={link}
                        href="#"
                        onClick={() => setActive(null)}
                        style={{
                          fontFamily: FONT,
                          fontSize: 'clamp(1.2rem, 1.8vw, 1.7rem)',
                          fontWeight: 400,
                          color: '#1A1A1A',
                          lineHeight: 2.1,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Feature cards — images 6–7, titles 8–9 */}
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'clamp(1rem, 2vw, 1.6rem)' }}>
                {PANEL.cards.map((card, i) => (
                  <a key={i} href="#" onClick={() => setActive(null)} className="group block" style={{ textDecoration: 'none', color: '#1A1A1A' }}>
                    {/* Image — item 6 / 7, blurs in */}
                    <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16 / 10' }}>
                      <img
                        data-n2-card-img
                        src={card.img}
                        alt=""
                        aria-hidden
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    {/* Meta — item 8 / 9 */}
                    <div data-n2-card-meta>
                      <h4 style={{ fontFamily: FONT, fontSize: 'clamp(1rem, 1.4vw, 1.3rem)', fontWeight: 500, margin: 'clamp(0.7rem, 1.2vw, 1rem) 0 0.35rem' }}>
                        <FlipSpan label={card.title} />
                      </h4>
                      {/* Border-bottom instead of text-decoration so the underline isn't clipped by char overflow:hidden */}
                      <FlipSpan
                        label={card.cta}
                        style={{ fontFamily: FONT, fontSize: 'clamp(0.72rem, 0.85vw, 0.82rem)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', borderBottom: '1px solid currentColor', paddingBottom: '1px' }}
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile overlay ── */}
      <div
        ref={mobileRef}
        className="fixed inset-0 z-[70] md:hidden"
        style={{ display: 'none', opacity: 0, background: '#0a0a0a' }}
      >
        <a href="#" aria-label="Aureum home" className="absolute" style={{ top: 'clamp(1rem, 2vw, 1.4rem)', left: 'clamp(1.5rem, 4vw, 2rem)' }}>
          <img src={LOGO} alt="Aureum" className="brightness-0 invert" style={{ height: '34px', width: 'auto' }} />
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="absolute inline-flex items-center justify-center transition-transform duration-300 hover:rotate-90"
          style={{ top: 'clamp(1rem, 2vw, 1.4rem)', right: 'clamp(1.5rem, 4vw, 2rem)', width: '44px', height: '44px', borderRadius: '50%', background: 'var(--color-surface)', border: 'none', cursor: 'pointer' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" stroke="#111" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <line x1="5" y1="5" x2="19" y2="19" />
            <line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        </button>

        <nav className="flex h-full flex-col justify-center" style={{ padding: '0 clamp(1.5rem, 6vw, 3rem)', gap: '0.2rem' }}>
          {MOBILE_LINKS.map((link, i) => (
            <FlipLink
              key={i}
              label={link}
              href="#"
              onClick={() => setMobileOpen(false)}
              isMobile
              style={{
                fontFamily: FONT,
                fontSize: 'clamp(1.6rem, 7vw, 2.4rem)',
                fontWeight: 400,
                letterSpacing: '0.01em',
                textTransform: 'uppercase',
                color: '#ffffff',
                lineHeight: 1.7,
              }}
            />
          ))}
        </nav>
      </div>
    </>
  )
}
