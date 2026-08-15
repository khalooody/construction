import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BrandLogo } from '@/components/BrandLogo'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/register-gsap'
import { useHashNavigate } from '@/lib/links'
import { useT, useLang } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'

const GOLD = '#f4c20d'

const NAV_LINKS = [
  { href: '#about',    ar: 'عن الشركة',            en: 'About' },
  { href: '#projects', ar: 'المشاريع',             en: 'Projects' },
  { href: '#services', ar: 'خدماتنا',              en: 'Services' },
  { href: '#csr',      ar: 'المسؤولية الأجتماعية', en: 'Social Responsibility' },
  { href: '#quality',  ar: 'الجودة والسلامة',      en: 'Quality & Safety' },
  { href: '#careers',  ar: 'توظيف',                en: 'Careers' },
  { href: '#media',    ar: 'المركز الاعلامي',      en: 'Media Center' },
  { href: '#resources', ar: 'مركز الموارد',        en: 'Resource Center' },
]

function NavLink({ href, label, baseColor, accentColor, isActive, onClick }: {
  href: string; label: string; baseColor: string; accentColor: string
  isActive?: boolean; onClick?: () => void
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  const onEnter = () => {
    if (isActive) return
    const el = ref.current; if (!el) return
    const chars = el.querySelectorAll<HTMLElement>('[data-nl-char]')
    const ul    = el.querySelector<HTMLElement>('[data-nl-ul]')
    if (!ul) return
    gsap.killTweensOf([chars, ul, el])
    gsap.to(el,    { color: accentColor, duration: 0.22, ease: 'power2.out' })
    gsap.to(ul,    { background: accentColor, scaleX: 1, transformOrigin: 'right center', duration: 0.4, ease: 'power3.out' })
    gsap.set(chars, { y: 0 })
    gsap.to(chars, { y: -5, duration: 0.18, ease: 'power2.out', stagger: { each: 0.04 }, yoyo: true, repeat: 1, overwrite: 'auto' })
  }

  const onLeave = () => {
    if (isActive) return
    const el = ref.current; if (!el) return
    const chars = el.querySelectorAll<HTMLElement>('[data-nl-char]')
    const ul    = el.querySelector<HTMLElement>('[data-nl-ul]')
    if (!ul) return
    gsap.killTweensOf([chars, ul, el])
    gsap.to(el,    { color: baseColor, duration: 0.28, ease: 'power2.out' })
    gsap.to(ul,    { scaleX: 0, background: accentColor, transformOrigin: 'left center', duration: 0.35, ease: 'power3.inOut' })
    gsap.to(chars, { y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' })
  }

  return (
    <a
      ref={ref}
      href={href}
      data-sn-item
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onClick ? (e) => { e.preventDefault(); onClick() } : undefined}
      className="relative inline-block"
      style={{
        fontFamily: FONT, fontSize: '0.92rem', fontWeight: isActive ? 700 : 500,
        textDecoration: 'none', whiteSpace: 'nowrap',
        color: isActive ? accentColor : baseColor,
      }}
    >
      {label.split(' ').map((word, i, arr) => (
        <Fragment key={i}>
          <span data-nl-char className="inline-block" style={{ willChange: 'transform' }}>{word}</span>
          {i < arr.length - 1 && ' '}
        </Fragment>
      ))}
      <span
        data-nl-ul
        aria-hidden
        className="absolute block"
        style={{
          insetInlineStart: 0, bottom: '-5px', height: '1px', width: '100%',
          background: accentColor,
          transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'right center',
        }}
      />
    </a>
  )
}

type SiteNavbarProps = {
  /** Play the blur-in entrance. Coordinate with preloader on home; leave true elsewhere. */
  play?: boolean
  /** Marks one nav href as the active/current page (gold colour + permanent underline). */
  activeHref?: string
  /** Override logo click. Default: native anchor to #hero-desktop-2. */
  onLogoClick?: () => void
  /** When set, EVERY nav link click calls this instead of the default anchor href. */
  onNavLinkClick?: (href: string) => void
  /** Section ID that flips the bar to yellow when in view (e.g. 'service-2'). */
  yellowSectionId?: string
  /** Footer section ID — hides the bar on mobile when footer enters view. */
  footerSectionId?: string
  /** Force the bar to stay dark even when at the top of the page (non-home pages). */
  alwaysDark?: boolean
}

export function SiteNavbar({
  play = true,
  activeHref,
  onLogoClick,
  onNavLinkClick,
  yellowSectionId,
  footerSectionId,
  alwaysDark = false,
}: SiteNavbarProps) {
  const resolveHashLink = useHashNavigate()
  const t = useT()
  const { toggle } = useLang()
  const barRef = useRef<HTMLDivElement>(null)

  const [menuOpen,    setMenuOpen]    = useState(false)
  const [scrolled,    setScrolled]    = useState(false)
  const [overService, setOverService] = useState(false)
  const [hideNav,     setHideNav]     = useState(false)
  const [isMobile,    setIsMobile]    = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const apply = () => setIsMobile(mq.matches)
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  /* ينشر ارتفاع الشريط في ‎--navbar-h‎ على <html> — تستخدمه الأشرطة اللاصقة
     داخل الصفحات (مثل شريط خدماتنا) لتتوقف أسفله بدل أن تختفي تحته. */
  useLayoutEffect(() => {
    const el = barRef.current
    if (!el) return
    const apply = () => {
      document.documentElement.style.setProperty('--navbar-h', `${el.offsetHeight}px`)
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => {
      ro.disconnect()
      document.documentElement.style.removeProperty('--navbar-h')
    }
  }, [])

  useEffect(() => {
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis
    if (menuOpen) { lenis?.stop(); document.body.style.overflow = 'hidden' }
    else          { lenis?.start(); document.body.style.overflow = '' }
    return () => { lenis?.start(); document.body.style.overflow = '' }
  }, [menuOpen])

  const isYellowBar    = (scrolled || alwaysDark) && overService
  const navBg          = (!scrolled && !alwaysDark) ? 'transparent' : (overService ? GOLD : '#0d0d0d')
  const navBorder      = isYellowBar ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.18)'
  const logoVariant    = isYellowBar ? 'black' : 'white'
  const navTextColor   = isYellowBar ? '#1A1A1A' : 'rgba(255,255,255,0.9)'
  const navAccentColor = isYellowBar ? '#1A1A1A' : GOLD
  const touchBg        = isYellowBar ? '#1A1A1A' : '#ffffff'
  const touchText      = isYellowBar ? '#ffffff' : '#1A1A1A'
  const touchFill      = isYellowBar ? '#ffffff' : GOLD
  const mobileColor    = isYellowBar ? '#1A1A1A' : '#ffffff'

  const touchRef     = useRef<HTMLAnchorElement>(null)
  const touchFillRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (touchFillRef.current)
      gsap.set(touchFillRef.current, { scaleY: 0, transformOrigin: 'bottom center' })
  }, [isMobile])

  const touchEnter = () => {
    const fill = touchFillRef.current, btn = touchRef.current
    if (!fill || !btn) return
    const label = btn.querySelector<HTMLElement>('[data-touch-label]')
    gsap.killTweensOf([fill, label])
    gsap.set(fill, { transformOrigin: 'bottom center' })
    gsap.to(fill,  { scaleY: 1, duration: 0.4, ease: 'power3.out' })
    gsap.to(label, { color: '#1A1A1A', duration: 0.2, delay: 0.1 })
  }

  const touchLeave = () => {
    const fill = touchFillRef.current, btn = touchRef.current
    if (!fill || !btn) return
    const label = btn.querySelector<HTMLElement>('[data-touch-label]')
    gsap.killTweensOf([fill, label])
    gsap.set(fill, { transformOrigin: 'top center' })
    gsap.to(fill,  { scaleY: 0, duration: 0.35, ease: 'power3.inOut' })
    gsap.to(label, { color: touchText, duration: 0.25 })
  }

  /* حالة «مرّرنا للأسفل» تُقرأ من موضع التمرير الفعلي في كل حدث تمرير —
     لا من ScrollTrigger بلا عنصر تشغيل، لأن ذلك يعتمد على onToggle وحده
     فيبقى الشريط شفافاً وسط الصفحة إن فات التبديل (بعد pin أو refresh). */
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 80)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  useGSAP(() => {
    const triggers: ScrollTrigger[] = []

    if (yellowSectionId) {
      const el = document.querySelector<HTMLElement>(`#${yellowSectionId}`)
      if (el) triggers.push(ScrollTrigger.create({
        trigger: el, start: 'top 80px', end: 'bottom 80px',
        onToggle: (self) => setOverService(self.isActive),
      }))
    }

    if (footerSectionId) {
      const el = document.querySelector<HTMLElement>(`#${footerSectionId}`)
      if (el) triggers.push(ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'max',
        onToggle: (self) => setHideNav(self.isActive),
      }))
    }

    return () => triggers.forEach(t => t.kill())
  }, { scope: barRef })

  useGSAP(() => {
    const bar = barRef.current; if (!bar) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(bar)

    gsap.set(q('[data-sn-item]'), { opacity: 0, filter: 'blur(12px)', x: 20 })
    gsap.set(q('[data-sn-logo]'), { opacity: 0, filter: 'blur(12px)' })

    if (reduced) {
      gsap.set(q('[data-sn-item],[data-sn-logo]'), { opacity: 1, filter: 'blur(0px)', x: 0 })
      return
    }

    if (!play) return

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to(q('[data-sn-item]'), { opacity: 1, filter: 'blur(0px)', x: 0, duration: 0.7, stagger: 0.08 }, 0.15)
      .to(q('[data-sn-logo]'), { opacity: 1, filter: 'blur(0px)', duration: 0.7 }, 0.25)
  }, { dependencies: [play], scope: barRef })

  const getLinkClick = (href: string): (() => void) | undefined => {
    if (onNavLinkClick) return () => onNavLinkClick(href)
    return resolveHashLink(href)
  }

  /* يُركَّب الشريط في <body> مباشرة: أي أب يحمل transform/filter يُحوّل
     position:fixed إلى ما يشبه absolute فيمرّ الشريط مع الصفحة عند النزول.
     البورتال يضمن بقاءه منسوباً إلى نافذة العرض في كل الصفحات. */
  return createPortal(
    <>
      <div
        ref={barRef}
        className="fixed left-0 right-0 z-50 flex items-center justify-between"
        style={{
          /* يُزاح للأسفل بمقدار ارتفاع شريط «نموذج وهمي» إن كان معروضاً. */
          top: 'var(--demo-banner-h, 0px)',
          padding: '1.4rem clamp(1.25rem, 6vw, 200px)',
          background: navBg,
          borderBottom: `1px solid ${navBorder}`,
          transform: (hideNav && isMobile) ? 'translateY(-100%)' : 'translateY(0)',
          pointerEvents: (hideNav && isMobile) ? 'none' : 'auto',
          transition: 'background 0.4s ease, border-color 0.4s ease, transform 0.45s ease',
        }}
      >
        <a
          href="#hero-desktop-2"
          data-sn-logo
          className="block shrink-0"
          aria-label="درع الوطن للمقاولات"
          onClick={onLogoClick ? (e) => { e.preventDefault(); onLogoClick() } : undefined}
        >
          <BrandLogo variant={logoVariant} className="h-9 w-auto md:h-10" />
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map(({ href, ar, en }) => (
            <NavLink
              key={href}
              href={href}
              label={t(ar, en)}
              baseColor={navTextColor}
              accentColor={navAccentColor}
              isActive={href === activeHref}
              onClick={getLinkClick(href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            ref={touchRef}
            href="#contact"
            data-sn-item
            onMouseEnter={touchEnter}
            onMouseLeave={touchLeave}
            onClick={(e) => { const h = getLinkClick('#contact'); if (h) { e.preventDefault(); h() } }}
            className="relative hidden md:inline-flex items-center overflow-hidden"
            style={{
              fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500,
              color: touchText, background: touchBg, padding: '0.55rem 1.4rem',
              transition: 'background 0.4s ease, color 0.4s ease',
            }}
          >
            <span
              ref={touchFillRef}
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: touchFill, transformOrigin: 'bottom center' }}
            />
            <span data-touch-label className="relative z-10" style={{ color: touchText }}>{t('تواصل معنا', 'Contact us')}</span>
          </a>

          <button
            type="button"
            data-sn-item
            onClick={toggle}
            className="hidden md:inline-block"
            style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', color: navTextColor }}
            onMouseEnter={e => { e.currentTarget.style.color = navAccentColor }}
            onMouseLeave={e => { e.currentTarget.style.color = navTextColor }}
          >
            {t('English', 'العربية')}
          </button>

          <button
            type="button"
            aria-label={t('القائمة', 'Menu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            style={{ color: mobileColor }}
          >
            <svg viewBox="0 0 11 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="w-[18px]" style={{ height: 'auto', aspectRatio: '11/6' }}>
              <rect x="0" y="1" width="11" height="1" fill="currentColor" />
              <rect x="0" y="4" width="11" height="1" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="lg:hidden fixed inset-0 z-[60]"
        style={{ pointerEvents: menuOpen ? 'auto' : 'none' }}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0"
          style={{ background: 'rgba(0,0,0,0.55)', opacity: menuOpen ? 1 : 0, transition: 'opacity 0.4s ease' }}
        />
        <div
          role="dialog"
          aria-modal="true"
          className="absolute top-0 left-0 h-full flex flex-col"
          style={{
            width: 'min(82vw, 360px)',
            background: '#0d0d0d',
            transform: menuOpen ? 'translateX(0)' : 'translateX(-100%)',
            transition: 'transform 0.45s cubic-bezier(0.16,1,0.3,1)',
            boxShadow: menuOpen ? '0 0 60px rgba(0,0,0,0.5)' : 'none',
            padding: '1.4rem 1.6rem 2rem',
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: '2.5rem' }}>
            <BrandLogo variant="white" className="h-8 w-auto" />
            <button
              type="button"
              aria-label={t('إغلاق القائمة', 'Close menu')}
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center"
              style={{ color: '#ffffff', fontSize: '1.6rem', lineHeight: 1 }}
            >✕</button>
          </div>

          <nav className="flex flex-col" style={{ gap: '0.2rem' }}>
            {NAV_LINKS.map(({ href, ar, en }) => {
              const handler = getLinkClick(href)
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => {
                    if (handler) { e.preventDefault(); handler() }
                    setMenuOpen(false)
                  }}
                  style={{
                    fontFamily: FONT, fontSize: '1.15rem', fontWeight: href === activeHref ? 700 : 500,
                    color: href === activeHref ? GOLD : 'rgba(255,255,255,0.9)',
                    textDecoration: 'none', padding: '0.7rem 0',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {t(ar, en)}
                </a>
              )
            })}
          </nav>

          <div className="mt-auto flex flex-col" style={{ gap: '1rem', paddingTop: '2rem' }}>
            <a
              href="#contact"
              onClick={(e) => {
                const h = getLinkClick('#contact')
                if (h) { e.preventDefault(); h() }
                setMenuOpen(false)
              }}
              className="inline-flex items-center justify-center"
              style={{
                fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500,
                color: '#1A1A1A', background: GOLD, padding: '0.85rem 1.4rem',
                textDecoration: 'none',
              }}
            >{t('تواصل معنا', 'Contact us')}</a>
            <button
              type="button"
              onClick={() => { toggle(); setMenuOpen(false) }}
              className="inline-flex items-center justify-center"
              style={{
                fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer',
                color: 'rgba(255,255,255,0.75)', background: 'none',
                border: '1px solid rgba(255,255,255,0.25)', padding: '0.8rem 1.4rem',
              }}
            >{t('English', 'العربية')}</button>
          </div>
        </div>
      </div>
    </>,
    document.body,
  )
}
