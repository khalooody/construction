import { useLayoutEffect, useRef, useState } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { gsap, useGSAP } from '@/lib/register-gsap'

const BG_IMG = '/hero-bg-aureum.png'

type HeroSectionProps = { play?: boolean }

/** Split a string into animated word spans (blur-reveal from left). */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          data-hero-word
          className="inline-block"
          style={{ willChange: 'opacity, filter, transform' }}
        >
          {word}{' '}
        </span>
      ))}
    </>
  )
}

export function HeroSection({ play = true }: HeroSectionProps) {
  const root     = useRef<HTMLElement>(null)
  const bgRef    = useRef<HTMLImageElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const watchRef = useRef<HTMLDivElement>(null)

  // Button refs
  const btnRef   = useRef<HTMLAnchorElement>(null)
  const fillRef  = useRef<HTMLSpanElement>(null)

  // تفضيل تقليل الحركة يُقرأ مرّة واحدة عند التركيب (مُهيِّئ كسول) بدل ضبط الحالة
  // داخل useEffect — فالحركة تُشتق أثناء العرض ولا تُسبّب عرضاً إضافياً متتالياً.
  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const kenburnsOn = play && !prefersReducedMotion

  // Set fill initial state immediately on mount
  useLayoutEffect(() => {
    if (fillRef.current) gsap.set(fillRef.current, { scaleX: 0, transformOrigin: 'left center' })
  }, [])

  // ── Button hover — gold sweep + arrow kick ─────────────────────────────────
  const handleBtnEnter = () => {
    const fill  = fillRef.current
    const btn   = btnRef.current
    if (!fill || !btn) return
    const arrow = btn.querySelector<SVGElement>('[data-btn-arrow]')
    const label = btn.querySelector<HTMLElement>('[data-btn-label]')
    gsap.killTweensOf([fill, arrow, label, btn])

    // Gold fill sweeps left → right
    gsap.set(fill, { transformOrigin: 'left center' })
    gsap.to(fill,  { scaleX: 1, duration: 0.5, ease: 'power3.inOut' })

    // Border transitions to gold
    gsap.to(btn,   { borderColor: 'rgba(201,169,98,1)', duration: 0.25, ease: 'power2.out' })

    // Text flips dark (contrast on gold)
    gsap.to(label, { color: '#0c0b0a', duration: 0.25, delay: 0.12, ease: 'power2.out' })

    // Arrow: shoots forward then settles
    gsap.to(arrow, { x: 8,  duration: 0.22, ease: 'power3.out', delay: 0.1 })
    gsap.to(arrow, { x: 3,  duration: 0.35, ease: 'power3.out', delay: 0.32, color: '#0c0b0a' })
  }

  const handleBtnLeave = () => {
    const fill  = fillRef.current
    const btn   = btnRef.current
    if (!fill || !btn) return
    const arrow = btn.querySelector<SVGElement>('[data-btn-arrow]')
    const label = btn.querySelector<HTMLElement>('[data-btn-label]')
    gsap.killTweensOf([fill, arrow, label, btn])

    // Gold fill sweeps back right → left
    gsap.set(fill, { transformOrigin: 'right center' })
    gsap.to(fill,  { scaleX: 0, duration: 0.42, ease: 'power3.inOut' })

    // Restore colors
    gsap.to(btn,   { borderColor: 'rgba(255,255,255,0.6)', duration: 0.3, ease: 'power2.out' })
    gsap.to(label, { color: '#ffffff', duration: 0.3, ease: 'power2.out' })
    gsap.to(arrow, { x: 0, color: '#ffffff', duration: 0.35, ease: 'power3.out' })
  }

  // ── Entrance timeline ──────────────────────────────────────────────────────
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      gsap.set(q('[data-nav]'),      { opacity: 0, y: -14 })
      gsap.set(q('[data-watch]'),    { yPercent: -120, opacity: 0 })
      gsap.set(q('[data-hero-word]'),{ opacity: 0, filter: 'blur(16px)', x: -22 })
      gsap.set(q('[data-cta]'),      { opacity: 0 })

      if (reduced) {
        gsap.set(q('[data-nav],[data-watch],[data-hero-word],[data-cta]'),
          { opacity: 1, y: 0, yPercent: 0, x: 0, filter: 'blur(0px)' })
        // بلا تشغيل Ken Burns هنا: الصنف يطبّق تكبيراً لا نهائياً (24s) بلا حارس
        // prefers-reduced-motion في الـCSS، فتشغيله لمن طلب تقليل الحركة يعكس المراد.
        return
      }

      if (!play) return

      const startScrollParallax = () => {
        const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true } as const
        if (bgRef.current)    gsap.to(bgRef.current,    { yPercent: -10, ease: 'none', scrollTrigger: st })
        if (watchRef.current) gsap.to(watchRef.current, { yPercent: -5,  ease: 'none', scrollTrigger: st })
      }

      gsap
        .timeline({ defaults: { ease: 'power3.out' }, onComplete: startScrollParallax })
        .to(q('[data-watch]'),     { yPercent: 0, opacity: 1, duration: 1.05 }, 0.15)
        .to(q('[data-nav]'),       { opacity: 1, y: 0, duration: 0.7 }, 0.35)
        // All headline + sub words cascade left-to-right with blur dissolve
        .to(q('[data-hero-word]'), {
          opacity: 1, filter: 'blur(0px)', x: 0,
          duration: 0.75, stagger: 0.07, ease: 'power3.out',
        }, 0.6)
        .to(q('[data-cta]'),       { opacity: 1, duration: 0.6 }, 1.8)

    },
    { dependencies: [play], scope: root, revertOnUpdate: true },
  )

  return (
    <section
      id="hero"
      ref={root}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '560px' }}
    >
      {/* Black fallback */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-black transition-none"
        style={{ opacity: play ? 0 : 1, visibility: play ? 'hidden' : 'visible' }}
        aria-hidden
      />

      {/* Background */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        <div
          className="relative h-full w-full will-change-transform"
          style={{ opacity: play ? 1 : 0, visibility: play ? 'visible' : 'hidden', pointerEvents: 'none' }}
        >
          <img
            ref={bgRef}
            src={BG_IMG}
            alt=""
            aria-hidden
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className={`pointer-events-none select-none absolute w-full object-cover object-center origin-center h-[120%] -top-[10%] ${kenburnsOn ? 'md:animate-kenburns' : ''}`}
          />
        </div>
      </div>

      {/* Scrim */}
      <div
        ref={scrimRef}
        className="pointer-events-none absolute inset-0 z-[9] transition-none"
        aria-hidden
        style={{ background: 'rgba(0,0,0,0.55)', opacity: play ? 1 : 0, visibility: play ? 'visible' : 'hidden' }}
      />

      {/* Watch portrait — hidden, kept for GSAP data-watch ref */}
      <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
        <div ref={watchRef} data-watch className="absolute hidden" aria-hidden />
      </div>

      {/* Navbar */}
      <div
        data-nav
        className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-6 pt-6 md:px-[3.06vw] md:pt-[1.6vw]"
      >
        <a href="#hero" className="block shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <BrandLogo className="h-9 w-auto md:h-[2.75rem]" />
        </a>
        <button type="button" aria-label="Open menu" className="flex h-10 w-10 items-center justify-center text-white md:h-8 md:w-8">
          <svg viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="w-[18px] md:w-[clamp(14px,1.15vw,18px)]" style={{ height: 'auto', aspectRatio: '11/6' }}>
            <rect x="0" y="1" width="11" height="1" fill="currentColor" />
            <rect x="0" y="4" width="11" height="1" fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* RIGHT — Big Arabic title */}
      <div
        className="absolute z-30 top-1/2 -translate-y-1/2"
        style={{ right: '200px', textAlign: 'right' }}
        dir="rtl"
      >
        <h1
          className="font-medium text-white leading-[1.08]"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 6rem)' }}
        >
          <span className="block">
            <Words text="نبني مستقبل" />
          </span>
          <span className="block" style={{ color: 'var(--color-accent)' }}>
            <Words text="المملكة" />
          </span>
        </h1>
      </div>

      {/* LEFT — Arabic description + CTA buttons */}
      <div
        data-cta
        className="absolute z-30 flex flex-col items-end"
        style={{ left: '200px', bottom: '8%', maxWidth: 'min(380px, 36vw)', textAlign: 'right' }}
        dir="rtl"
      >
        <p
          className="text-white/75 mb-7"
          style={{ fontSize: 'clamp(0.8rem, 1.05vw, 0.95rem)', lineHeight: 1.95 }}
        >
          <Words text="شركة سعودية متخصصة في تنفيذ الطرق السريعة والجسور الخرسانية، نخدم الجهات الحكومية ومطوري المشاريع الكبرى برؤية 2030. بسجل إنجاز موثق وطاقة تنفيذية جاهزة." />
        </p>

        <div className="flex gap-3 flex-wrap justify-end">
          {/* Primary — gold fill */}
          <a
            href="#featured"
            className="relative inline-flex items-center gap-2 overflow-hidden px-5 py-3 font-medium text-[#1A1A1A] transition-opacity hover:opacity-90 active:opacity-75"
            style={{
              background: 'var(--color-accent)',
              fontSize: 'clamp(0.65rem, 0.85vw, 0.75rem)',
              letterSpacing: '0.2em',
            }}
          >
            استعرض مشاريعنا
          </a>

          {/* Ghost — outline */}
          <a
            ref={btnRef}
            href="#contact"
            onMouseEnter={handleBtnEnter}
            onMouseLeave={handleBtnLeave}
            className="relative inline-flex items-center gap-2 overflow-hidden px-5 py-3 text-white"
            style={{
              fontSize: 'clamp(0.65rem, 0.85vw, 0.75rem)',
              letterSpacing: '0.2em',
              fontWeight: 500,
              border: '1px solid rgba(255,255,255,0.35)',
              background: 'rgba(10,10,10,0.35)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <span
              ref={fillRef}
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: 'var(--color-accent)', transformOrigin: 'left center' }}
            />
            <span data-btn-label className="relative z-10">تواصل معنا</span>
            <svg
              data-btn-arrow
              className="relative z-10 shrink-0 rotate-180"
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
