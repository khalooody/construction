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
import { usePageReveal } from '@/lib/usePageReveal'

/**
 * CareersPage — «توظيف» / "Careers".
 * مقدمة + لماذا الانضمام + شواغر حالية + نداء فعل. ثنائي اللغة.
 */

const INK   = '#1A1A1A'
const MUTED = '#8a8a8a'
const GOLD  = '#F4C20D'
const COPPER = '#8a8a8a'
const LINE  = 'rgba(17,17,17,0.1)'
const HERO_BG = '/Our-team.webp'

export function CareersPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)
  usePageReveal(root)

  const WHY = [
    { title: t('تخصص واحد بعمق', 'One specialty, in depth'), text: t('لا مشاريع متفرقة — تبني خبرة عميقة ومتراكمة في تخصص الطرق والجسور حصراً.', 'No scattered projects — you build deep, cumulative expertise in roads and bridges exclusively.') },
    { title: t('تدريب وتطوير مستمر', 'Continuous training & growth'), text: t('برنامج تدريب داخلي وفرص ترقٍّ حقيقية للكوادر السعودية في الأدوار القيادية الفنية.', 'An in-house training program and real promotion opportunities for Saudi talent in technical leadership roles.') },
    { title: t('السلامة أولاً', 'Safety first'), text: t('بيئة عمل بمعدل إصابات أقل من نصف المتوسط العالمي — التزام لا يقبل التفاوض.', 'A work environment with an injury rate below half the global average — a non-negotiable commitment.') },
    { title: t('مشاريع رؤية 2030', 'Vision 2030 projects'), text: t('العمل ضمن أبرز مشاريع المملكة الكبرى مثل NEOM ومشاريع البنية التحتية الوطنية.', 'Working on the Kingdom’s flagship projects such as NEOM and national infrastructure.') },
  ]

  const POSITIONS = [
    { role: t('مهندس موقع — طرق سريعة', 'Site Engineer — Highways'), type: t('دوام كامل', 'Full-time'), loc: t('الرياض / مواقع المشاريع', 'Riyadh / project sites') },
    { role: t('مهندس إنشائي — جسور خرسانية', 'Structural Engineer — Concrete Bridges'), type: t('دوام كامل', 'Full-time'), loc: t('الرياض', 'Riyadh') },
    { role: t('مهندس سلامة معتمد (NEBOSH)', 'Certified Safety Engineer (NEBOSH)'), type: t('دوام كامل', 'Full-time'), loc: t('مواقع المشاريع', 'Project sites') },
    { role: t('مراقب جودة — أعمال أسفلت وخرسانة', 'Quality Inspector — Asphalt & Concrete'), type: t('دوام كامل', 'Full-time'), loc: t('مواقع المشاريع', 'Project sites') },
    { role: t('متدرب هندسي — برنامج التدريب الداخلي', 'Engineering Trainee — In-house Program'), type: t('تدريب', 'Internship'), loc: t('الرياض', 'Riyadh') },
  ]

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#careers" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        focus="center"
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('توظيف', 'Careers') }]}
        title={t('انضم', 'Join')}
        titleLight={t('إلى فريقنا', 'our team')}
        subtitle={t('نبحث عن كوادر سعودية تشاركنا الشغف بتخصص الطرق والجسور — وتبني معنا خبرة وطنية متراكمة.', 'We are looking for Saudi talent that shares our passion for roads and bridges — and builds cumulative national expertise with us.')}
      />

      {/* لماذا الانضمام */}
      <section style={{ background: INK, padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-reveal style={{ textAlign: 'start', maxWidth: 680, marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
              <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('لماذا درع الوطن للمقاولات', 'Why National Shield Contracting')}</span>
              <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', fontWeight: 500, color: '#ffffff', margin: 0 }}>{t('مكان يُبنى فيه المهندس كما تُبنى الطرق', 'A place where engineers are built as carefully as roads')}</h2>
            </div>
            <div data-cascade className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}>
              {WHY.map((w) => (
                <div key={w.title} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)', padding: 'clamp(1.8rem, 2.5vw, 2.2rem)', textAlign: 'start' }}>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <svg viewBox="0 0 48 48" fill="none" width="42" height="42"><path d="M8 40V20L24 8l16 12v20H28V28h-8v12H8Z" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <h4 style={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 500, color: '#ffffff', margin: '0 0 0.6rem' }}>{w.title}</h4>
                  <p style={{ fontFamily: FONT, fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, margin: 0 }}>{w.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* الشواغر */}
      <section style={{ background: 'var(--color-surface)', borderTop: `1px solid rgba(17,17,17,0.08)`, padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1000px' }}>
          <ScrollReveal scrub>
            <div data-reveal style={{ textAlign: 'start', marginBottom: 'clamp(2rem, 4vw, 2.8rem)' }}>
              <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('الشواغر الحالية', 'Open positions')}</span>
              <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', fontWeight: 500, color: INK, margin: 0 }}>{t('فرص مفتوحة للانضمام', 'Opportunities to join')}</h2>
            </div>
            <div className="flex flex-col" style={{ gap: '0.9rem' }}>
              {POSITIONS.map((p) => (
                <div key={p.role} data-rise className="flex flex-col sm:flex-row sm:items-center sm:justify-between" style={{ background: 'var(--color-surface)', border: `1px solid ${LINE}`, boxShadow: CARD_SHADOW, padding: 'clamp(1.3rem, 2vw, 1.6rem) clamp(1.4rem, 2.2vw, 1.8rem)', gap: '1rem', textAlign: 'start' }}>
                  <div>
                    <h4 style={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 500, color: INK, margin: '0 0 0.4rem' }}>{p.role}</h4>
                    <div className="flex flex-wrap" style={{ gap: '1.2rem', fontFamily: FONT, fontSize: '0.82rem', color: MUTED }}>
                      <span style={{ color: COPPER, fontWeight: 500 }}>{p.type}</span>
                      <span>{p.loc}</span>
                    </div>
                  </div>
                  <button type="button" onClick={() => navigate('contact')} className="inline-flex items-center justify-center self-start sm:self-auto" style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: 'transparent', border: `1px solid ${INK}`, padding: '0.7rem 1.6rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = GOLD; e.currentTarget.style.borderColor = GOLD }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = INK }}>
                    {t('قدّم الآن', 'Apply now')} {t('←', '→')}
                  </button>
                </div>
              ))}
            </div>
            <p data-reveal style={{ fontFamily: FONT, fontSize: '0.88rem', color: MUTED, lineHeight: 1.7, margin: '1.6rem 0 0', textAlign: 'start' }}>{t('لا تجد الدور المناسب؟ أرسل سيرتك الذاتية على ', "Can't find the right role? Send your CV to ")}<span style={{ color: INK, fontWeight: 500 }} dir="ltr">careers@nationalshield.sa</span>{t(' وسنتواصل معك عند توفّر فرصة مناسبة.', ' and we will reach out when a suitable opportunity opens.')}</p>
          </ScrollReveal>
        </div>
      </section>

      <Cta1Section
        heading={t('جاهز للانضمام إلى فريق متخصص؟', 'Ready to join a specialised team?')}
        body={t('أرسل سيرتك الذاتية أو تواصل مع فريق الموارد البشرية لمعرفة المزيد عن الفرص المتاحة.', 'Send your CV or contact the HR team to learn more about available opportunities.')}
        buttonLabel={t('تواصل معنا', 'Contact us')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
