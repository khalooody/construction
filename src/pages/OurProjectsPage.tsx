import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { Project1 } from '@/components/Project1'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { SiteNavbar } from '@/components/SiteNavbar'
import { Cta1Section } from '@/sections/Cta1Section'
import { useLang, useT, loc, type Localized } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { PROJECTS, FILTERS, type CategoryKey } from '@/data/projects'

/**
 * OurProjectsPage — "مشاريعنا المنفذة" (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * Standalone page reached from the navbar's «المشاريع» link via the brand
 * yellow slide transition (see lib/navigation). Reuses the home page's
 * branding + interactions: blur-in hero reveal, yellow stats band, gold-fill
 * buttons, and a filterable grid built from the reusable <Project1> card.
 * بيانات المشاريع مشتركة في data/projects (تُستخدم أيضاً في صفحة التفاصيل).
 * ────────────────────────────────────────────────────────────────────────
 */

const INK    = '#1A1A1A'
const YELLOW  = '#F4C20D'
const HERO_BG = '/head1.webp'

const STATS: Array<{ icon: 'check' | 'clock' | 'money'; value: string; label: Localized }> = [
  { icon: 'check', value: '8',     label: { ar: 'مشاريع منجزة وجارية', en: 'projects delivered & ongoing' } },
  { icon: 'clock', value: '95%',   label: { ar: 'نسبة التسليم في الوقت المحدد', en: 'on-time delivery rate' } },
  { icon: 'money', value: '+650',  label: { ar: 'مليون ريال قيمة إجمالية', en: 'million SAR total value' } },
]


function StatIcon({ name }: { name: 'check' | 'clock' | 'money' }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: '#F4C20D', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (name === 'check') return (<svg {...common}><path d="M20 6 9 17l-5-5" /></svg>)
  if (name === 'clock') return (<svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>)
  return (<svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v10M9.5 9.5a2.5 2 0 0 1 2.5-1.5c1.4 0 2.5.8 2.5 1.8s-1.1 1.7-2.5 1.7-2.5.7-2.5 1.7.9 1.8 2.5 1.8a2.5 2 0 0 0 2.5-1.5" /></svg>)
}

export function OurProjectsPage() {
  const { navigate } = useNavigation()
  const { lang } = useLang()
  const t = useT()
  const root      = useRef<HTMLDivElement>(null)
  const heroRef   = useRef<HTMLElement>(null)
  const heroBgRef = useRef<HTMLImageElement>(null)
  const [filter, setFilter] = useState<CategoryKey>('all')

  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter)

  // ── Hero entrance (immediate) + stats / filters scroll-reveal ──
  useGSAP(() => {
    const el = root.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(el)

    if (!reduced) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(q('[data-ph-crumb]'), { opacity: 0, y: 14, filter: 'blur(8px)',  duration: 0.6 }, 0.2)
        .from(q('[data-ph-word]'),  { opacity: 0, y: 22, filter: 'blur(12px)', duration: 0.7, stagger: 0.09 }, 0.3)
    }

    const statEls   = q('[data-ph-stat]')
    const filterEls = q('[data-ph-filter]')

    if (!reduced && statEls.length) {
      gsap.from(statEls, {
        opacity: 0, y: 26, filter: 'blur(10px)',
        duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: statEls[0], start: 'top 88%', once: true },
      })
    }

    if (!reduced && filterEls.length) {
      gsap.from(filterEls, {
        opacity: 0, y: 18, filter: 'blur(8px)',
        duration: 0.55, stagger: 0.07, ease: 'power3.out',
        scrollTrigger: { trigger: filterEls[0], start: 'top 90%', once: true },
      })
    }

  }, { scope: root })

  // ── Hero parallax (scroll scrub) + mouse-follow ──
  useGSAP(() => {
    const heroEl = heroRef.current
    const bg     = heroBgRef.current
    if (!heroEl || !bg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // نقطة أصل علوية ⇒ التكبير ينمو للأسفل وحده، فيبقى أعلى الشريط (الوجوه واللوحات)
    // ملاصقاً لأعلى الإطار بلا قصّ، ثم يصعد مع التمرير.
    gsap.set(bg, { scale: 1.18, transformOrigin: 'center top' })

    gsap.fromTo(bg, { yPercent: 0 }, {
      yPercent: -8, ease: 'none',
      scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: 1 },
    })

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const xTo = gsap.quickTo(bg, 'x', { duration: 1.2, ease: 'power3' })
      const yTo = gsap.quickTo(bg, 'y', { duration: 1.2, ease: 'power3' })
      const onMove = (e: MouseEvent) => {
        const r  = heroEl.getBoundingClientRect()
        const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2
        const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2
        xTo(nx * 18)
        yTo(ny * 12)
      }
      heroEl.addEventListener('mousemove', onMove)
      return () => heroEl.removeEventListener('mousemove', onMove)
    }
  }, { scope: root })

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar
        activeHref="#projects"
        onLogoClick={() => navigate('home')}
        footerSectionId="footer-3"
        alwaysDark
      />

      {/* ════ رأس الصفحة (صورة + عنوان) ════ */}
      <section ref={heroRef} className="relative w-full overflow-hidden" style={{ height: 'clamp(420px, 62vh, 476px)' }}>
        <img
          ref={heroBgRef}
          src={HERO_BG}
          alt=""
          aria-hidden
          loading="eager"
          decoding="sync"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-top"
          style={{ filter: 'brightness(0.62)', willChange: 'transform' }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.6) 100%)' }}
        />

        <div
          className="absolute z-10"
          style={{ right: 'clamp(1.5rem, 6vw, 200px)', left: 'clamp(1.5rem, 6vw, 200px)', bottom: 'clamp(2.5rem, 8vh, 5rem)', textAlign: 'start' }}
        >
          {/* فتات الخبز */}
          <div data-ph-crumb style={{ marginBottom: '0.9rem' }}>
            <button
              type="button"
              onClick={() => navigate('home')}
              style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              onMouseEnter={(e) => { e.currentTarget.style.color = YELLOW }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#ffffff' }}
            >
              {t('الرئيسية', 'Home')}
            </button>
            <span style={{ fontFamily: FONT, fontSize: '0.95rem', color: '#ffffff', margin: '0 0.5rem' }}>{t('←', '›')}</span>
            <span style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#ffffff' }}>{t('المشاريع', 'Projects')}</span>
          </div>

          {/* العنوان */}
          <h1 className="text-white" style={{ fontFamily: FONT, fontSize: 'clamp(2.4rem, 5.5vw, 4rem)', fontWeight: 500, lineHeight: 1.1, margin: 0 }}>
            {t('مشاريعنا المنفذة', 'Our Delivered Projects').split(' ').map((w, i) => (
              <span key={i} data-ph-word className="inline-block" style={{ marginInlineEnd: '0.25em', willChange: 'opacity, filter, transform' }}>{w}</span>
            ))}
          </h1>
        </div>
      </section>

      {/* ════ الشريط الأصفر — إحصائيات ════ */}
      <section style={{ background: YELLOW, padding: 'clamp(1.4rem, 3vw, 2rem) clamp(1.5rem, 5vw, 5rem)' }}>
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-3 items-center text-center"
          style={{ maxWidth: '1200px', gap: 'clamp(1.2rem, 3vw, 2rem)' }}
        >
          {STATS.map((s) => (
            <div key={s.label.en} data-ph-stat className="flex items-center justify-center gap-3">
              <span
                className="flex shrink-0 items-center justify-center rounded-full"
                style={{ width: 38, height: 38, background: INK }}
              >
                <StatIcon name={s.icon} />
              </span>
              <span style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)', fontWeight: 500, color: INK }}>
                {s.value} {loc(s.label, lang)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ════ التصفية + شبكة المشاريع ════ */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3rem, 6vw, 6rem) clamp(1.25rem, 6vw, 120px)' }}>
        {/* أزرار التصفية */}
        <div className="flex flex-wrap items-center justify-center" style={{ gap: '1rem', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          {FILTERS.map((f) => {
            const isActive = f.key === filter
            return (
              <button
                key={f.key}
                type="button"
                data-ph-filter
                onClick={() => setFilter(f.key)}
                style={{
                  fontFamily: FONT, fontSize: 'clamp(0.85rem, 1vw, 0.95rem)', fontWeight: 500,
                  color: isActive ? INK : '#555',
                  background: isActive ? YELLOW : 'transparent',
                  border: `1px solid ${isActive ? YELLOW : 'rgba(17,17,17,0.25)'}`,
                  padding: '0.75rem 2rem', cursor: 'pointer',
                  transition: 'background 0.3s ease, border-color 0.3s ease, color 0.3s ease',
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.borderColor = INK }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.borderColor = 'rgba(17,17,17,0.25)' }}
              >
                {loc(f.label, lang)}
              </button>
            )
          })}
        </div>

        {/* الشبكة — تُعاد الحركة عند تبديل التصفية بفضل المفتاح */}
        <ScrollReveal key={filter}>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{ gap: 'clamp(2rem, 3vw, 3rem)' }}
          >
            {visible.map((p) => (
              <Project1
                key={p.id}
                image={p.image}
                category={loc(p.client, lang)}
                title={loc(p.title, lang)}
                description={loc(p.description, lang)}
                ctaLabel={t('قراءة التفاصيل الكاملة', 'Read the full case study')}
                onSelect={() => navigate('project-detail', p.id)}
              />
            ))}
          </div>
        </ScrollReveal>
      </section>

      <Cta1Section
        heading={t('مشروعكم القادم يستحق أفضل سجل في السوق', 'Your next project deserves the best record in the market')}
        body={t('فريقنا الهندسي جاهز لتقديم العرض الفني الكامل – طرقاً كانت أم جسوراً أم تقاطعات.', 'Our engineering team is ready to deliver the full technical proposal — roads, bridges or interchanges.')}
        buttonLabel={t('طلب العرض الفني', 'Request a technical proposal')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
