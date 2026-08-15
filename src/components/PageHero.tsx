import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { useT } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'

/**
 * PageHero — رأس صفحة داخلي موحّد (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * نفس تفاعل الصفحة الرئيسية وصفحتَي «عن الشركة» و«المشاريع»:
 *  • خلفية صورة + بارالاكس عند التمرير + تتبّع خفيف للماوس.
 *  • فتات خبز + عنوان يظهر كلمةً كلمة مع بلور يتلاشى من الأسفل.
 * مكوّن مستقل بنطاق GSAP خاص به ليُعاد استخدامه في كل الصفحات الفرعية.
 */

const YELLOW = '#F4C20D'

export type Crumb = { label: string; onClick?: () => void }

type PageHeroProps = {
  bg:          string
  crumbs:      Crumb[]
  title:       string
  /** جزء ثانٍ من العنوان بوزن خفيف ولون فاتح (اختياري). */
  titleLight?: string
  /** نص وصفي تحت العنوان (اختياري). */
  subtitle?:   string
  /** درجة تعتيم الصورة (0–1). الافتراضي 0.62. */
  brightness?: number
  /**
   * موضع تأطير الصورة داخل الإطار. في كل حالة تُضبط نقطة أصل التكبير على نفس
   * الحافة، فينمو التكبير بعيداً عنها ولا يقتطع منها شيئاً:
   *  • 'top'    — الافتراضي، لشرائط الهيدر العريضة (‏~4.7:1) التي محتواها في أعلاها.
   *  • 'center' — لصورة عادية النسبة يكون موضوعها في وسطها.
   *  • 'bottom' — لصورة موضوعها في أسفلها (صفّ أمامي، حدث في مقدّمة المشهد).
   */
  focus?: 'top' | 'center' | 'bottom'
}

/**
 * لكل موضع: محاذاة object-fit، ونقطة أصل التكبير، ومدى انزياح البارالاكس.
 * التكبير 1.18 يخلق فائضاً ١٨٪ يتوزّع بحسب نقطة الأصل، والمدى يبقى داخله دائماً
 * وإلا انكشفت حافة الإطار: علوية ⇒ الفائض كله أسفل [-18,0]، مركزية ⇒ ±9،
 * سفلية ⇒ الفائض كله أعلى [0,18].
 */
const FOCUS_MAP = {
  top:    { objectClass: 'object-top',    origin: 'center top',    fromY: 0, toY: -8 },
  center: { objectClass: 'object-center', origin: 'center center', fromY: 8, toY: -8 },
  bottom: { objectClass: 'object-bottom', origin: 'center bottom', fromY: 0, toY:  8 },
} as const

export function PageHero({ bg, crumbs, title, titleLight, subtitle, brightness = 0.62, focus = 'top' }: PageHeroProps) {
  const t = useT()
  const heroRef   = useRef<HTMLElement>(null)
  const heroBgRef = useRef<HTMLImageElement>(null)

  useGSAP(() => {
    const heroEl = heroRef.current
    const bgEl   = heroBgRef.current
    if (!heroEl) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(heroEl)

    if (!reduced) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(q('[data-hero-crumb]'), { opacity: 0, y: 14, filter: 'blur(8px)',  duration: 0.6 }, 0.15)
        .from(q('[data-hero-word]'),  { opacity: 0, y: 22, filter: 'blur(12px)', duration: 0.7, stagger: 0.08 }, 0.25)
        .from(q('[data-hero-sub]'),   { opacity: 0, y: 14, filter: 'blur(8px)',  duration: 0.6 }, 0.5)
    }

    if (bgEl && !reduced) {
      gsap.set(bgEl, { scale: 1.18, transformOrigin: FOCUS_MAP[focus].origin })
      gsap.fromTo(bgEl, { yPercent: FOCUS_MAP[focus].fromY }, {
        yPercent: FOCUS_MAP[focus].toY, ease: 'none',
        scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: 1 },
      })
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const xTo = gsap.quickTo(bgEl, 'x', { duration: 1.2, ease: 'power3' })
        const yTo = gsap.quickTo(bgEl, 'y', { duration: 1.2, ease: 'power3' })
        const onMove = (e: MouseEvent) => {
          const r  = heroEl.getBoundingClientRect()
          const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2
          const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2
          xTo(nx * 18); yTo(ny * 12)
        }
        heroEl.addEventListener('mousemove', onMove)
        return () => heroEl.removeEventListener('mousemove', onMove)
      }
    }

  }, { scope: heroRef })

  return (
    /* ارتفاع أدنى + محتوى في التدفّق الطبيعي (لا absolute): على شاشات الموبايل
       يكون العنوان والنص الوصفي أطول من الارتفاع الثابت، فيتمدّد القسم بدل أن
       يُقتطع محتواه أعلى الإطار. الحشوة العلوية تُبقيه أسفل الشريط الثابت. */
    <section
      ref={heroRef}
      className="relative flex w-full items-end overflow-hidden"
      style={{ minHeight: 'clamp(420px, 62vh, 476px)' }}
    >
      <img
        ref={heroBgRef}
        src={bg}
        alt=""
        aria-hidden
        loading="eager"
        decoding="sync"
        className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover ${FOCUS_MAP[focus].objectClass}`}
        style={{ filter: `brightness(${brightness})`, willChange: 'transform' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.6) 100%)' }}
      />

      <div
        className="relative z-10 w-full"
        style={{
          paddingInline:  'clamp(1.5rem, 6vw, 200px)',
          paddingBottom:  'clamp(2.5rem, 8vh, 5rem)',
          paddingTop:     'calc(var(--demo-banner-h, 0px) + 7rem)',
          textAlign: 'start',
        }}
      >
        <div data-hero-crumb style={{ marginBottom: '0.9rem' }}>
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1
            return (
              <span key={i}>
                {last ? (
                  <span style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#ffffff' }}>{c.label}</span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={c.onClick}
                      style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#ffffff', background: 'none', border: 'none', cursor: c.onClick ? 'pointer' : 'default', padding: 0 }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = YELLOW }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#ffffff' }}
                    >
                      {c.label}
                    </button>
                    <span style={{ fontFamily: FONT, fontSize: '0.95rem', color: '#ffffff', margin: '0 0.5rem' }}>{t('←', '›')}</span>
                  </>
                )}
              </span>
            )
          })}
        </div>

        <h1 className="text-white" style={{ fontFamily: FONT, fontSize: 'clamp(2.4rem, 5.5vw, 4rem)', fontWeight: 500, lineHeight: 1.1, margin: 0 }}>
          {title.split(' ').map((w, i) => (
            <span key={`t${i}`} data-hero-word className="inline-block" style={{ marginInlineEnd: '0.25em', willChange: 'opacity, filter, transform' }}>{w}</span>
          ))}
          {titleLight && titleLight.split(' ').map((w, i) => (
            <span key={`l${i}`} data-hero-word className="inline-block" style={{ marginInlineEnd: '0.25em', color: '#ffffff', fontWeight: 300, willChange: 'opacity, filter, transform' }}>{w}</span>
          ))}
        </h1>

        {subtitle && (
          <p data-hero-sub style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)', color: '#ffffff', lineHeight: 1.7, margin: '1rem 0 0', maxWidth: '620px' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
