import { useRef, useState } from 'react'
import { SiteNavbar } from '@/components/SiteNavbar'
import { PageHero } from '@/components/PageHero'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Cta1Section } from '@/sections/Cta1Section'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { useLang, useT, loc } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { CARD_SHADOW } from '@/lib/ui'
import { NEWS, NEWS_CATEGORIES, NEWS_FILTERS, type NewsCategory } from '@/data/news'

/**
 * NewsPage — «المركز الإعلامي» (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * تصفية حسب الفئة + خبر مميّز + شبكة بطاقات + نشرة بريدية. كل بطاقة تفتح
 * صفحة المقال المنفصلة. ثنائي اللغة (عربي/إنجليزي).
 */

const INK   = '#1A1A1A'
const MUTED = '#8a8a8a'
const GOLD  = '#F4C20D'
const HERO_BG = '/head5.webp'

/** نمط سطر المقدّمة أسفل العنوان — موحّد بين البطاقة المميّزة وبطاقات الشبكة. */
const SUBTITLE: React.CSSProperties = {
  fontFamily: FONT,
  fontSize:   'clamp(1.05rem, 1.4vw, 1.2rem)',
  fontWeight: 500,
  color:      '#69839F',
  lineHeight: 1.6,
  margin:     '0 0 2rem',
}

/** شارة الفئة — لون موحّد لكل الفئات (خلفية داكنة مصمتة) لتبقى واضحة فوق أي صورة. */
function CatTag({ category }: { category: NewsCategory }) {
  const { lang } = useLang()
  const c = NEWS_CATEGORIES[category]
  return (
    <span style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 500, color: '#ffffff', background: INK, border: 'none', padding: '7px 15px', letterSpacing: '0.03em' }}>{loc(c.label, lang)}</span>
  )
}

function CardMedia({ category, image, alt }: { category: NewsCategory; image?: string; alt?: string }) {
  const c = NEWS_CATEGORIES[category]
  if (image) return <img src={image} alt={alt ?? ''} loading="lazy" className="h-full w-full" style={{ objectFit: 'cover', display: 'block' }} />
  return (
    <svg viewBox="0 0 420 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="420" height="180" fill="#1E1E22" />
      <g opacity="0.3"><line x1="0" y1="60" x2="420" y2="60" stroke="#52555D" strokeWidth="0.5" /><line x1="0" y1="120" x2="420" y2="120" stroke="#52555D" strokeWidth="0.5" /></g>
      <path d="M-40 150 Q180 110 420 130" stroke="#2A2A2E" strokeWidth="44" fill="none" />
      <path d="M-40 150 Q180 110 420 130" stroke={c.color} strokeWidth="2" strokeDasharray="20 16" fill="none" opacity="0.5" />
      <circle cx="210" cy="80" r="26" stroke={c.color} strokeWidth="2" fill="none" opacity="0.5" />
    </svg>
  )
}

export function NewsPage() {
  const { navigate } = useNavigation()
  const { lang } = useLang()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<'all' | NewsCategory>('all')

  const [featured, ...rest] = NEWS
  const visible = filter === 'all' ? rest : rest.filter(n => n.category === filter)
  const openArticle = (id: string) => navigate('news-article', id)
  const arrow = t('←', '→')

  /** نقر عنصر داخلي (الصورة / زر التفاصيل) — يمنع وصول الحدث لحاوية البطاقة فلا يتكرر التنقّل. */
  const openFromChild = (e: React.MouseEvent, id: string) => { e.stopPropagation(); openArticle(id) }
  /** فتح البطاقة بلوحة المفاتيح — Enter أو Space، مع منع تمرير الصفحة عند المسافة. */
  const cardKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    openArticle(id)
  }

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#media" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('المركز الإعلامي', 'Media Center') }]}
        title={t('الأخبار', 'News')}
        titleLight={t('والتحديثات', '& Updates')}
      />

      {/* تصفية */}
      <div className="sticky z-40" style={{ top: 0, background: 'var(--color-surface)', borderBottom: '1px solid rgba(17,17,17,0.08)' }}>
        <div className="flex flex-wrap items-center" style={{ gap: '0.5rem', padding: '1.1rem clamp(1.25rem, 6vw, 120px)' }}>
          <span style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 500, color: MUTED, marginInlineEnd: '0.5rem' }}>{t('تصفية حسب:', 'Filter by:')}</span>
          {NEWS_FILTERS.map((f) => {
            const active = f.key === filter
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: active ? 700 : 500, color: active ? INK : MUTED, background: active ? GOLD : 'transparent', border: `1px solid ${active ? GOLD : 'rgba(17,17,17,0.18)'}`, padding: '0.5rem 1.1rem', cursor: 'pointer', borderRadius: 2, transition: 'all 0.2s ease' }}
              >
                {loc(f.label, lang)}
              </button>
            )
          })}
        </div>
      </div>

      {/* الخبر المميّز */}
      {filter === 'all' && (
        <section style={{ background: 'var(--color-surface)', padding: 'clamp(3rem, 6vw, 5rem) clamp(1.25rem, 6vw, 120px) clamp(1.5rem, 3vw, 2.5rem)' }}>
          <div>
            <ScrollReveal>
              <div
                data-reveal
                role="link"
                tabIndex={0}
                onClick={() => openArticle(featured.id)}
                onKeyDown={(e) => cardKeyDown(e, featured.id)}
                className="ri-frame grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]"
                style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.1)', boxShadow: CARD_SHADOW, overflow: 'hidden', cursor: 'pointer' }}
              >
                <div className="ri-frame relative" style={{ minHeight: 'clamp(360px, 34vw, 520px)', ['--ri-zoom' as string]: '1.06' }}>
                  <span style={{ position: 'absolute', top: 20, insetInlineStart: 20, zIndex: 2, background: GOLD, color: INK, fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, padding: '6px 14px' }}>{t('آخر تحديث', 'Latest')}</span>
                  <div className="ri-zoom-layer h-full"><CardMedia category={featured.category} image={featured.image} alt={loc(featured.title, lang)} /></div>
                </div>
                <div className="flex flex-col justify-center" style={{ padding: 'clamp(2rem, 3.5vw, 3rem)', textAlign: 'start' }}>
                  <div style={{ marginBottom: '0.9rem' }}><CatTag category={featured.category} /></div>
                  <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', fontWeight: 500, color: INK, lineHeight: 1.35, margin: '0 0 1rem' }}>{loc(featured.title, lang)}</h2>
                  <p style={SUBTITLE}>{loc(featured.subtitle, lang)}</p>
                  <div className="flex items-center" style={{ gap: '0.8rem', fontFamily: FONT, fontSize: '0.82rem', color: MUTED, marginBottom: '1.4rem' }}>
                    <span>{loc(featured.date, lang)}</span><span style={{ width: 3, height: 3, borderRadius: '50%', background: '#bbb' }} /><span>{loc(featured.readTime, lang)}</span>
                  </div>
                  <button type="button" onClick={(e) => openFromChild(e, featured.id)} style={{ fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, color: GOLD, background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'start' }}>{t('قراءة التفاصيل الكاملة', 'Read the full story')} {arrow}</button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* الشبكة */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.25rem, 6vw, 120px) clamp(3.5rem, 7vw, 6rem)' }}>
        <div>
          <ScrollReveal key={filter}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 'clamp(2rem, 3vw, 3rem)' }}>
              {visible.map((n) => (
                <article
                  key={n.id}
                  data-reveal
                  role="link"
                  tabIndex={0}
                  onClick={() => openArticle(n.id)}
                  onKeyDown={(e) => cardKeyDown(e, n.id)}
                  className="ri-frame flex flex-col"
                  style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.1)', boxShadow: CARD_SHADOW, overflow: 'hidden', cursor: 'pointer' }}
                >
                  <button type="button" onClick={(e) => openFromChild(e, n.id)} className="ri-frame relative block w-full overflow-hidden" style={{ aspectRatio: '16 / 10', border: 'none', padding: 0, cursor: 'pointer', ['--ri-zoom' as string]: '1.07' }} aria-label={loc(n.title, lang)}>
                    <span style={{ position: 'absolute', top: 14, insetInlineStart: 14, zIndex: 2 }}><CatTag category={n.category} /></span>
                    <div className="ri-zoom-layer h-full"><CardMedia category={n.category} image={n.image} alt={loc(n.title, lang)} /></div>
                  </button>
                  <div className="flex flex-1 flex-col" style={{ padding: 'clamp(1.6rem, 2.4vw, 2.1rem)', textAlign: 'start' }}>
                    <div style={{ fontFamily: FONT, fontSize: '0.82rem', color: MUTED, marginBottom: '0.8rem' }}>{loc(n.date, lang)}</div>
                    <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.15rem, 1.5vw, 1.35rem)', fontWeight: 500, color: INK, lineHeight: 1.45, margin: '0 0 0.75rem' }}>{loc(n.title, lang)}</h3>
                    <p style={{ ...SUBTITLE, flex: 1 }}>{loc(n.subtitle, lang)}</p>
                    <button type="button" onClick={(e) => openFromChild(e, n.id)} style={{ fontFamily: FONT, fontSize: '0.88rem', fontWeight: 500, color: INK, background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'start', marginTop: 'auto' }}>{t('التفاصيل', 'Details')} {arrow}</button>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* النشرة البريدية */}
      <section style={{ background: 'var(--color-surface)', borderTop: '1px solid rgba(17,17,17,0.08)', padding: 'clamp(3.5rem, 6vw, 5rem) clamp(1.5rem, 6vw, 120px)' }}>
        <ScrollReveal scrub>
          <div data-reveal style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem, 2.4vw, 1.8rem)', fontWeight: 500, color: INK, margin: '0 0 0.9rem' }}>{t('تابع تحديثاتنا', 'Stay updated')}</h3>
            <p style={{ fontFamily: FONT, fontSize: '0.95rem', color: MUTED, lineHeight: 1.7, margin: '0 0 1.8rem' }}>{t('إنجازات المشاريع والشهادات الجديدة وأخبار الفريق — مباشرة إلى بريدك، دون رسائل غير ضرورية.', 'Project milestones, new certifications and team news — straight to your inbox, no spam.')}</p>
            <form className="flex flex-col sm:flex-row" style={{ gap: '0.7rem' }} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={t('بريدك الإلكتروني', 'Your email')} style={{ flex: 1, fontFamily: FONT, fontSize: '0.95rem', padding: '0.85rem 1.2rem', background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.15)', borderRadius: 2, color: INK }} />
              <button type="submit" style={{ fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, color: INK, background: GOLD, border: 'none', padding: '0.85rem 1.8rem', borderRadius: 2, cursor: 'pointer' }}>{t('اشترك الآن', 'Subscribe')}</button>
            </form>
          </div>
        </ScrollReveal>
      </section>

      <Cta1Section
        heading={t('تريدون تغطية إعلامية لمشروع مشترك؟', 'Want media coverage for a joint project?')}
        body={t('فريق التواصل المؤسسي جاهز للرد على استفسارات الصحافة والشراكات الإعلامية.', 'Our corporate communications team is ready to handle press inquiries and media partnerships.')}
        buttonLabel={t('تواصلوا معنا', 'Contact us')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
