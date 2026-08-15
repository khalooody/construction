import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FONT } from '@/lib/fonts'
import { SiteNavbar } from '@/components/SiteNavbar'
import { useNavigation } from '@/lib/navigation'
import { useT } from '@/lib/i18n'

type HeroDesktop2Props = {
  /** Plays the entrance once the preloader reveals the page (coordinated by App). */
  play?: boolean
}

const BG_VIDEO = '/Hero-video1.mp4'
const GOLD     = '#f4c20d'

/** كلمات العنوان — تظهر بضبابية من جهة البداية. */
function Words({ text, highlightWords = [] }: { text: string; highlightWords?: string[] }) {
  return (
    <>
      {text.split(' ').map((word, i) => {
        const isHighlighted = highlightWords.includes(word)

        return (
          <span
            key={i}
            data-h2-word
            className="inline-block"
            style={{
              willChange: 'opacity, filter, transform',
              marginInlineEnd: '0.2em',
              fontWeight: isHighlighted ? 300 : undefined,
              color: isHighlighted ? '#CECECE' : undefined,
            }}
          >
            {word}
          </span>
        )
      })}
    </>
  )
}


export function HeroDesktop2Section({ play = true }: HeroDesktop2Props) {
  const { navigate } = useNavigation()
  const t = useT()
  const HERO = {
    eyebrow:  t('متخصصون في الطرق والجسور', 'Specialists in roads & bridges'),
    headline: t('نبني البنية التحتية التي تصمد عبر الأجيال', 'We build the infrastructure that endures across generations'),
    highlight: t('التي تصمد عبر الأجيال', 'that endures across generations'),
    body:     t('شركة سعودية متخصصة في تنفيذ الطرق السريعة والجسور الخرسانية، نخدم الجهات الحكومية ومطوري المشاريع الكبرى برؤية 2030. بسجل إنجاز موثق وطاقة تنفيذية جاهزة.', 'A Saudi company specialised in building highways and concrete bridges, serving government entities and major Vision 2030 developers — with a documented delivery record and ready execution capacity.'),
    ctaPrimary:   { label: t('ملف الشركة التعريفي', 'Company profile'), href: '#about' },
    ctaSecondary: { label: t('أستكشف مشاريعنا', 'Explore our projects'),     href: '#projects' },
    scrollCue: t('انزل الى الاسفل', 'Scroll down'),
  }
  const root  = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLVideoElement>(null)
  const scrollDotRef = useRef<HTMLSpanElement>(null)

  // كشف الموبايل (أقل من نقطة lg) لتبديل تخطيط الهيرو إلى عمود مكدّس.
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const apply = () => setIsMobile(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  /* الفيديو يُربط ويبدأ التخزين المؤقّت فور التركيب — أي خلف ستارة التحميل —
   * كي يظهر شغّالاً لحظة الكشف بلا ملصق يومض قبله. صار حجمه معقولاً (‏~5MB)
   * فيُشغَّل في كل المقاسات، و`assetsReady` لا ينتظره فلا يؤخّر رفع الستارة. */

  // تشغيل الفيديو تلقائياً — بعض المتصفحات تتجاهل خاصية autoPlay إن رُكّب العنصر
  // أثناء عمل الـ preloader، لذا نعيد المحاولة صراحةً مع بقائه صامتاً.
  useEffect(() => {
    const v = bgRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => { /* تجاهل رفض المتصفح للتشغيل التلقائي */ })
  }, [])

  // ── CTA Primary (outline) — gold liquid fill from bottom ─────────────────
  const ctaPrimaryRef     = useRef<HTMLAnchorElement>(null)
  const ctaPrimaryFillRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (ctaPrimaryFillRef.current)
      gsap.set(ctaPrimaryFillRef.current, { scaleY: 0, transformOrigin: 'bottom center' })
  }, [isMobile])

  const ctaPrimaryEnter = () => {
    const fill = ctaPrimaryFillRef.current, btn = ctaPrimaryRef.current
    if (!fill || !btn) return
    const label = btn.querySelector<HTMLElement>('[data-cta1-label]')
    gsap.killTweensOf([fill, label, btn])
    gsap.set(fill, { transformOrigin: 'bottom center' })
    gsap.to(fill,  { scaleY: 1, duration: 0.45, ease: 'power3.out' })
    gsap.to(btn,   { borderColor: GOLD, duration: 0.25 })
    gsap.to(label, { color: '#1A1A1A', duration: 0.2, delay: 0.15 })
  }
  const ctaPrimaryLeave = () => {
    const fill = ctaPrimaryFillRef.current, btn = ctaPrimaryRef.current
    if (!fill || !btn) return
    const label = btn.querySelector<HTMLElement>('[data-cta1-label]')
    gsap.killTweensOf([fill, label, btn])
    gsap.set(fill, { transformOrigin: 'top center' })
    gsap.to(fill,  { scaleY: 0, duration: 0.38, ease: 'power3.inOut' })
    gsap.to(btn,   { borderColor: 'rgba(255,255,255,0.5)', duration: 0.3 })
    gsap.to(label, { color: '#ffffff', duration: 0.28 })
  }

  useGSAP(() => {
    if (scrollDotRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        scrollDotRef.current,
        { y: -6 },
        { y: 6, duration: 0.9, ease: 'sine.inOut', repeat: -1, yoyo: true },
      )
    }
  }, { dependencies: [play], scope: root })

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      gsap.set(q('[data-h2-word]'), { opacity: 0, filter: 'blur(16px)', x: 22 })
      gsap.set(q('[data-h2-cta]'), { opacity: 0, y: 16 })

      if (reduced) {
        gsap.set(q('[data-h2-word],[data-h2-cta]'), { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' })
        return
      }

      if (!play) return

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: -8, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to(q('[data-h2-word]'), { opacity: 1, filter: 'blur(0px)', x: 0, duration: 0.75, stagger: 0.06 }, 0.55)
        .to(q('[data-h2-cta]'),  { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 1.2)

    },
    { dependencies: [play], scope: root },
  )

  // ── محتوى الهيرو (مشترك بين التخطيطين) ──
  const eyebrowBlock = (
    <div data-h2-cta style={{ marginBottom: '1.1rem' }}>
      <span style={{ fontFamily: FONT, fontSize: 'clamp(0.85rem, 1vw, 1rem)', fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>
        {HERO.eyebrow}
      </span>
      <span
        aria-hidden
        style={{
          display: 'inline-block', width: '52px', height: '1px',
          background: 'rgba(255,255,255,0.5)', verticalAlign: 'middle',
          marginInlineStart: '0.75rem',
        }}
      />
    </div>
  )

  const titleBlock = (
    <h1
      className="text-white"
      style={{ fontFamily: FONT, fontSize: 'clamp(2.7rem, 6.2vw, 4rem)', fontWeight: 500, lineHeight: 1.13, margin: 0, textAlign: 'start' }}
    >
      <Words text={HERO.headline} highlightWords={HERO.highlight.split(' ')} />
    </h1>
  )

  const paragraphBlock = (
    <p
      data-h2-cta
      style={{
        fontFamily: FONT, fontSize: 'clamp(0.88rem, 1.05vw, 1.3rem)', fontWeight: 400,
        lineHeight: 1.6, color: 'rgb(255,255,255)',
        margin: '0 0 clamp(1.4rem, 2.5vw, 2rem)',
      }}
    >
      {HERO.body}
    </p>
  )

  const buttonsBlock = (
    <div
      data-h2-cta
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        flexWrap: 'wrap',
        alignItems: isMobile ? 'stretch' : 'center',
        gap: '1rem',
      }}
    >
      {/* Primary: outline → gold liquid fill from bottom */}
      <a
        ref={ctaPrimaryRef}
        href={HERO.ctaPrimary.href}
        className="relative inline-flex items-center justify-center overflow-hidden"
        style={{
          fontFamily: FONT, fontSize: 'clamp(0.82rem, 0.95vw, 0.92rem)', fontWeight: 500, color: '#ffffff',
          border: '1px solid rgba(255,255,255,0.5)', padding: '0.8rem 1.8rem',
        }}
        onMouseEnter={isMobile ? undefined : ctaPrimaryEnter}
        onMouseLeave={isMobile ? undefined : ctaPrimaryLeave}
      >
        <span
          ref={ctaPrimaryFillRef}
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: GOLD, transform: 'scaleY(0)', transformOrigin: 'bottom center' }}
        />
        <span data-cta1-label className="relative z-10">{HERO.ctaPrimary.label}</span>
      </a>

      {/* Secondary: white base + gold panel slides in from right on hover (CSS-driven) */}
      <a
        href={HERO.ctaSecondary.href}
        onClick={(e) => { e.preventDefault(); navigate('projects') }}
        className="group relative inline-flex items-center justify-center overflow-hidden"
        style={{
          fontFamily: FONT, fontSize: 'clamp(0.82rem, 0.95vw, 0.92rem)', fontWeight: 500, color: '#1A1A1A',
          background: 'var(--color-surface)', border: '1px solid var(--color-surface)', padding: '0.8rem 1.8rem',
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 translate-x-full transition-transform duration-[450ms] ease-out group-hover:translate-x-0"
          style={{ background: GOLD }}
        />
        <span className="relative z-10">{HERO.ctaSecondary.label}</span>
      </a>
    </div>
  )

  return (
    <section
      id="hero-desktop-2"
      ref={root}
      className="relative w-full overflow-hidden"
      style={isMobile ? { minHeight: '100svh' } : { height: '100svh', minHeight: '560px' }}
    >
      {/* الخلفية — فيديو يعمل تلقائياً بدون صوت مع تكرار مستمر */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={bgRef}
          src={BG_VIDEO}
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          tabIndex={-1}
          className="pointer-events-none absolute w-full select-none object-cover object-center"
          style={{ height: '120%', top: '-10%' }}
        />
      </div>

      {/* تعتيم الفيديو: 40% ثابتة عبر النصف العلوي، ثم تدرّج إلى 60% في الأسفل
          حيث يقع العنوان والأزرار. لا `brightness` على العنصر نفسه كي تبقى
          النسب صادقة لا مركّبة. */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0.40) 50%, rgba(0,0,0,0.60) 100%)' }}
      />

      <SiteNavbar play={play} yellowSectionId="service-2" footerSectionId="footer-3" />

      {isMobile ? (
        /* ── تخطيط الموبايل: عمود مكدّس مُمركز عمودياً ── */
        <div
          className="absolute inset-0 z-20 flex flex-col justify-center"
          style={{
            padding: '6rem clamp(1.5rem, 6vw, 3rem) 5rem',
            textAlign: 'start',
          }}
        >
          {eyebrowBlock}
          {titleBlock}
          <div style={{ marginTop: 'clamp(1.4rem, 4vw, 2rem)' }}>
            {paragraphBlock}
            {buttonsBlock}
          </div>
        </div>
      ) : (
        <>
          {/* ── كتلة العنوان — أعلى، مُمركزة أفقياً داخل النصف الأيمن ── */}
          <div
            style={{
              position: 'absolute',
              top: '36%',
              left: '75%',
              transform: 'translate(-50%, -50%)',
              zIndex: 20,
              width: 'clamp(320px, 44vw, 680px)',
              textAlign: 'start',
            }}
          >
            {eyebrowBlock}
            {titleBlock}
          </div>

          {/* ── الفقرة والأزرار — أسفل، مُمركزة أفقياً داخل النصف الأيسر ── */}
          <div
            style={{
              position: 'absolute',
              bottom: 'clamp(5.5rem, 20vh, 16rem)',
              left: '25%',
              transform: 'translateX(-50%)',
              zIndex: 20,
              width: 'clamp(280px, 36vw, 520px)',
              textAlign: 'start',
            }}
          >
            {paragraphBlock}
            {buttonsBlock}
          </div>

          {/* مؤشّر التمرير (وسط الأسفل) — أجهزة سطح المكتب فقط */}
          <div data-h2-cta className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-3">
            <span style={{ fontFamily: FONT, fontSize: '0.8rem', fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>
              {HERO.scrollCue}
            </span>
            <span aria-hidden style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.5)' }} />
            <span ref={scrollDotRef} aria-hidden style={{ width: '22px', height: '30px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.6)', willChange: 'transform' }} />
          </div>
        </>
      )}
    </section>
  )
}
