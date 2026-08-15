import { useRef } from 'react'
import { SiteNavbar } from '@/components/SiteNavbar'
import { PageHero } from '@/components/PageHero'
import { RevealImage } from '@/components/RevealImage'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Cta1Section } from '@/sections/Cta1Section'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { useLang, useT, loc } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { STAT_VALUE, STAT_LABEL } from '@/lib/ui'
import { NEWS, NEWS_CATEGORIES, type NewsCategory } from '@/data/news'

const CATEGORY_HERO: Record<NewsCategory, string> = {
  project: '/hero-desktop-3-bg.png',
  cert:    '/hero-desktop-5-bg.jpg',
  team:    '/hero-desktop-4-bg.webp',
  award:   '/cta-legacy-bg.png',
}

/**
 * NewsArticlePage — صفحة مقال إخباري واحد (درع الوطن للمقاولات)
 * ────────────────────────────────────────────────────────────────────────
 * يلتقط المقال المحدّد من سياق التنقّل (projectId) ويعرضه وحده بتفاصيله الكاملة،
 * مع تنقّل للمقال السابق/التالي. المحتوى ثنائي اللغة من data/news.ts.
 *
 * التخطيط عمودان على الشاشات الكبيرة: عمود الصورة أولاً في الـ DOM فيظهر على
 * اليمين في الاتجاه العربي (RTL) ويبقى ملتصقاً أثناء تمرير المحتوى على اليسار.
 */

const INK    = '#1A1A1A'
const BODY   = '#2a2a2a'
const MUTED  = '#8a8a8a'
const AIRWAY = '#69839F' // لون سطر المقدّمة أسفل العنوان — موحّد مع بطاقات المركز الإعلامي
const GOLD   = '#F4C20D' // stats numbers + prev/next hover

export function NewsArticlePage() {
  const { projectId, navigate } = useNavigation()
  const { lang } = useLang()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)

  const foundIdx = NEWS.findIndex(n => n.id === projectId)
  const i = foundIdx < 0 ? 0 : foundIdx
  const article = NEWS[i]
  const prev = NEWS[i - 1]
  const next = NEWS[i + 1]
  const cat = NEWS_CATEGORIES[article.category]

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#media" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={article.image ?? CATEGORY_HERO[article.category]}
        brightness={0.5}
        crumbs={[
          { label: t('الرئيسية', 'Home'), onClick: () => navigate('home') },
          { label: t('الأخبار', 'News'), onClick: () => navigate('news') },
          { label: loc(article.title, lang) },
        ]}
        title={loc(article.title, lang)}
      />

      {/* المقال */}
      <article style={{ maxWidth: 1440, margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 120px) clamp(3rem, 6vw, 5rem)' }}>
        <div className="grid grid-cols-1 items-start lg:grid-cols-[1.25fr_1fr]" style={{ gap: 'clamp(2rem, 4.5vw, 4.5rem)' }}>
          {/* عمود الصورة — أول في الـ DOM ⇒ اليمين في العربية، ملتصق أثناء التمرير */}
          <div className="lg:sticky lg:self-start" style={{ top: '6rem' }}>
            <RevealImage
              src={article.image ?? CATEGORY_HERO[article.category]}
              alt={loc(article.title, lang)}
              from="right"
              style={{ width: '100%', aspectRatio: '1 / 1', maxHeight: 'calc(100vh - 9rem)' }}
            />
            <div style={{ fontFamily: FONT, fontSize: '0.78rem', color: MUTED, lineHeight: 1.6, marginTop: '0.9rem', textAlign: 'start' }}>
              {loc(cat.label, lang)} — {loc(article.date, lang)}
            </div>
          </div>

          {/* عمود المحتوى — اليسار في العربية */}
          <div>
            <ScrollReveal>
              <div data-reveal style={{ textAlign: 'start' }}>
                <div className="flex flex-wrap items-center" style={{ gap: '0.9rem', marginBottom: '1.2rem' }}>
                  <span style={{ fontFamily: FONT, fontSize: '0.68rem', fontWeight: 500, color: cat.color, background: cat.bg, border: `1px solid ${cat.border}`, padding: '6px 14px', letterSpacing: '0.04em' }}>{loc(cat.label, lang)}</span>
                  <span style={{ fontFamily: FONT, fontSize: '0.82rem', color: MUTED }}>{loc(article.date, lang)}</span>
                  <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#bbb' }} />
                  <span style={{ fontFamily: FONT, fontSize: '0.82rem', color: MUTED }}>{loc(article.readTime, lang)}</span>
                </div>
                {/* العنوان معروض في الـ PageHero أعلاه — لا يُكرَّر هنا */}
                <p style={{ fontFamily: FONT, fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)', fontWeight: 500, color: AIRWAY, lineHeight: 1.6, margin: '0 0 2rem' }}>{loc(article.subtitle, lang)}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal scrub>
              <div data-reveal style={{ textAlign: 'start' }}>
                {article.paragraphs.map((p, pi) => (
                  <p key={pi} data-reveal style={{ fontFamily: FONT, fontSize: '1.05rem', color: BODY, lineHeight: 2, margin: '0 0 1.3rem' }}>{loc(p, lang)}</p>
                ))}
                {article.stats && (
                  <div data-reveal className="flex flex-wrap" style={{ gap: '2.5rem', margin: '2rem 0 0', padding: '1.6rem 0', borderTop: '1px solid rgba(17,17,17,0.12)', borderBottom: '1px solid rgba(17,17,17,0.12)' }}>
                    {article.stats.map((s) => (
                      <div key={s.l.en}>
                        <div style={STAT_VALUE}>{s.n}</div>
                        <div style={STAT_LABEL}>{loc(s.l, lang)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* تنقّل المقالات + العودة */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between" style={{ gap: '1rem', marginTop: 'clamp(2.5rem, 5vw, 3.5rem)', paddingTop: '1.6rem', borderTop: '1px solid rgba(17,17,17,0.1)' }}>
          <button type="button" onClick={() => navigate('news')} style={{ fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, color: INK, background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'start' }}>
            {t('→ العودة إلى الأخبار', '← Back to news')}
          </button>
          <div className="flex" style={{ gap: '1.4rem' }}>
            {prev && (
              <button type="button" onClick={() => navigate('news-article', prev.id)} style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: MUTED, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                onMouseEnter={(e) => { e.currentTarget.style.color = GOLD }} onMouseLeave={(e) => { e.currentTarget.style.color = MUTED }}>
                {t('السابق', 'Previous')}
              </button>
            )}
            {next && (
              <button type="button" onClick={() => navigate('news-article', next.id)} style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: MUTED, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                onMouseEnter={(e) => { e.currentTarget.style.color = GOLD }} onMouseLeave={(e) => { e.currentTarget.style.color = MUTED }}>
                {t('التالي', 'Next')}
              </button>
            )}
          </div>
        </div>
      </article>

      <Cta1Section
        heading={t('أخبركم أولاً بكل جديد', 'Be the first to know')}
        body={t('اشتركوا في نشرتنا البريدية لتصلكم إنجازات المشاريع والشهادات الجديدة أولاً بأول.', 'Subscribe to our newsletter to receive project milestones and new certifications first.')}
        buttonLabel={t('تواصلوا معنا', 'Contact us')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
