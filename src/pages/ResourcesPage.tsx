import { useRef } from 'react'
import { SiteNavbar } from '@/components/SiteNavbar'
import { PageHero } from '@/components/PageHero'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Cta1Section } from '@/sections/Cta1Section'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { useT } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { CARD_SHADOW } from '@/lib/ui'

/**
 * ResourcesPage — «مركز الموارد» / "Resource Center".
 * تحميل الملف التعريفي + فئات الموارد (PQ / دراسات حالة / المستثمرون). ثنائي اللغة.
 */

const INK   = '#1A1A1A'
const BODY  = '#444444'
const MUTED = '#6b6b6b'
const GOLD  = '#F4C20D'
const COPPER = '#6b6b6b'
const LINE  = 'rgba(17,17,17,0.14)'
const HERO_BG = '/head7.webp'

type Resource = { title: string; desc: string; size: string; locked?: boolean }

function DownloadIcon() {
  return (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>)
}

export function ResourcesPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)

  const CATEGORIES: Array<{ title: string; items: Resource[] }> = [
    {
      title: t('وثائق ملف PQ', 'PQ file documents'),
      items: [
        { title: t('حزمة الشهادات السارية', 'Valid certificates package'), desc: t('نسخ موثقة من ISO 9001، تصنيف المقاولين، السجل التجاري، والزكاة والضريبة.', 'Certified copies of ISO 9001, contractor classification, commercial registration, and zakat & tax.'), size: '2.8 MB' },
      ],
    },
    {
      title: t('دراسات حالة المشاريع', 'Project case studies'),
      items: [
        { title: t('طريق الملك فهد الدائري — دراسة حالة', 'King Fahd Ring Road — case study'), desc: t('التحدي والحل والنتيجة بالأرقام — 95M ريال، تسليم قبل الموعد بـ3 أسابيع.', 'Challenge, solution and result in numbers — SAR 95M, delivered 3 weeks early.'), size: '5.4 MB' },
        { title: t('جسر البحر الأحمر — دراسة حالة', 'Red Sea Bridge — case study'), desc: t('تصميم هندسي يراعي البيئة البحرية — 480 متراً بقيمة 145M ريال.', 'An engineering design tuned to the marine environment — 480 m at SAR 145M.'), size: '4.8 MB' },
        { title: t('طرق NEOM الداخلية — دراسة حالة', 'NEOM internal roads — case study'), desc: t('شبكة طرق في تضاريس جبلية وصحراوية — 110M ريال.', 'A road network in mountainous and desert terrain — SAR 110M.'), size: '4.1 MB', locked: true },
      ],
    },
  ]

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('مركز الموارد', 'Resource Center') }]}
        title={t('مركز', 'Resource')}
        titleLight={t('الموارد', 'Center')}
        subtitle={t('كل وثيقة قد تحتاجها جهة التمويل أو المطوّر أو المستثمر — في مكان واحد، جاهزة للتحميل المباشر.', 'Every document a financier, developer or investor might need — in one place, ready for direct download.')}
      />

      {/* التحميل الأساسي + فئات الموارد — قسم واحد متصل */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 6vw, 5rem) clamp(1.5rem, 6vw, 120px) clamp(3.5rem, 7vw, 6rem)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-reveal className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center" style={{ background: 'var(--color-surface)', border: `1px solid ${LINE}`, borderInlineEnd: `3px solid ${GOLD}`, boxShadow: CARD_SHADOW, gap: 'clamp(1.5rem, 3vw, 2.5rem)', padding: 'clamp(2rem, 3.5vw, 2.6rem)', textAlign: 'start' }}>
              <span className="flex shrink-0 items-center justify-center" style={{ width: 64, height: 64, background: 'rgba(244,194,13,0.16)', borderRadius: 4 }}>
                <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" width="32" height="32"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" /></svg>
              </span>
              <div>
                <div style={{ fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, color: COPPER, letterSpacing: '0.05em', marginBottom: '0.5rem' }}>{t('الملف الأول — ابدأ من هنا', 'The first file — start here')}</div>
                <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', fontWeight: 500, color: INK, margin: '0 0 0.5rem' }}>{t('ملف الشركة التعريفي الكامل', 'Full company profile')}</h3>
                <p style={{ fontFamily: FONT, fontSize: '0.9rem', color: BODY, lineHeight: 1.6, margin: 0 }}>{t('كل ما تحتاجه في وثيقة واحدة: الخبرات، الفريق القيادي، المعدات، الشهادات، والأرقام المالية.', 'Everything you need in one document: experience, leadership team, equipment, certificates, and financial figures.')}</p>
                <div className="flex flex-wrap" style={{ gap: '1.2rem', marginTop: '0.8rem', fontFamily: FONT, fontSize: '0.78rem', color: MUTED }}>
                  <span dir="ltr">{t('PDF — 24 صفحة', 'PDF — 24 pages')}</span><span dir="ltr">4.2 MB</span><span>{t('عربي / إنجليزي', 'Arabic / English')}</span>
                </div>
              </div>
              <a href="#" className="inline-flex items-center justify-center" style={{ fontFamily: FONT, fontSize: '0.9rem', fontWeight: 500, color: INK, background: GOLD, padding: '0.9rem 1.8rem', borderRadius: 2, textDecoration: 'none', gap: '0.5rem', whiteSpace: 'nowrap' }}>
                {t('تحميل الملف الكامل', 'Download the full file')} <DownloadIcon />
              </a>
            </div>
          </ScrollReveal>

          {/* فئات الموارد */}
          {CATEGORIES.map((cat) => (
            <ScrollReveal key={cat.title} scrub>
              <div data-reveal style={{ marginTop: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', fontWeight: 500, color: INK, margin: '0 0 1.6rem', textAlign: 'start' }}>{cat.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 'clamp(1.2rem, 2vw, 1.5rem)' }}>
                  {cat.items.map((r) => (
                    <div key={r.title} className="flex flex-col" style={{ background: 'var(--color-surface)', border: `1px solid ${LINE}`, boxShadow: CARD_SHADOW, padding: 'clamp(1.5rem, 2vw, 1.7rem)', textAlign: 'start', opacity: r.locked ? 0.88 : 1 }}>
                      <div className="flex items-start justify-between" style={{ marginBottom: '1.1rem' }}>
                        <span className="flex items-center justify-center" style={{ width: 42, height: 42, background: r.locked ? '#eeeeee' : 'rgba(244,194,13,0.16)', borderRadius: 3 }}>
                          <svg viewBox="0 0 24 24" fill="none" stroke={r.locked ? MUTED : GOLD} strokeWidth="2" width="22" height="22"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></svg>
                        </span>
                        <span style={{ fontFamily: FONT, fontSize: '0.68rem', fontWeight: 500, color: BODY, background: '#f0f0f0', border: `1px solid ${LINE}`, padding: '4px 10px' }} dir="ltr">PDF</span>
                      </div>
                      <h4 style={{ fontFamily: FONT, fontSize: '1rem', fontWeight: 500, color: INK, lineHeight: 1.4, margin: '0 0 0.5rem' }}>{r.title}</h4>
                      <p style={{ fontFamily: FONT, fontSize: '0.85rem', color: BODY, lineHeight: 1.65, margin: '0 0 1.1rem', flex: 1 }}>{r.desc}</p>
                      <div className="flex items-center justify-between" style={{ borderTop: `1px solid ${LINE}`, paddingTop: '0.9rem' }}>
                        <span style={{ fontFamily: FONT, fontSize: '0.72rem', color: MUTED }} dir="ltr">{r.size}</span>
                        {r.locked ? (
                          <span className="flex items-center" style={{ fontFamily: FONT, fontSize: '0.78rem', color: MUTED, gap: '0.4rem' }}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                            {t('عند الطلب', 'On request')}
                          </span>
                        ) : (
                          <a href="#" className="flex items-center" style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: 500, color: INK, textDecoration: 'none', gap: '0.4rem', borderBottom: `2px solid ${GOLD}`, paddingBottom: '2px' }}>{t('تحميل', 'Download')} <DownloadIcon /></a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Cta1Section
        heading={t('لم تجد الوثيقة التي تحتاجها؟', "Didn't find the document you need?")}
        body={t('تواصلوا معنا مباشرة — نجهّز أي مستند إضافي ضمن 48 ساعة.', 'Contact us directly — we prepare any additional document within 48 hours.')}
        buttonLabel={t('تواصلوا مع فريقنا', 'Contact our team')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
