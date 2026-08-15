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
 * CsrPage — «المسؤولية الاجتماعية» / "Social Responsibility".
 * مؤشرات + ثلاثة محاور + تفصيل السعودة (62% ← 70%) + خط زمني. ثنائي اللغة.
 */

const INK   = '#1A1A1A'
const BODY  = '#444444'
const MUTED = '#8a8a8a'
const GOLD  = '#F4C20D'
const COAL  = '#52555D'
const HERO_BG = '/head3.webp'

export function CsrPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)
  usePageReveal(root)

  const KPIS = [
    { n: '62%', l: t('نسبة السعوديين في الوظائف الفنية', 'Saudization in technical roles') },
    { n: '45', l: t('متدرباً سعودياً منذ 2020', 'Saudi trainees since 2020') },
    { n: '3', l: t('برامج تدريب مهني نشطة', 'active vocational training programs') },
    { n: '8', l: t('سنوات من المساهمة المجتمعية', 'years of community contribution') },
  ]

  const PILLARS = [
    { title: t('توطين الوظائف (السعودة)', 'Job localization (Saudization)'), text: t('نُعطي الأولوية لتوظيف وترقية المهندسين والفنيين السعوديين في المواقع الإشرافية والتنفيذية.', 'We prioritise hiring and promoting Saudi engineers and technicians in supervisory and execution roles.'), stat: '62%', statL: t('من الوظائف الفنية سعودية', 'of technical roles are Saudi') },
    { title: t('تدريب الكوادر الوطنية', 'Training national talent'), text: t('برنامج تدريب داخلي للمهندسين الجدد على تقنيات الطرق والجسور، بالشراكة مع كليات تقنية محلية.', 'An in-house program training new engineers on road and bridge techniques, in partnership with local technical colleges.'), stat: '45', statL: t('متدرباً سعودياً منذ 2020', 'Saudi trainees since 2020') },
    { title: t('دعم المجتمعات المحلية', 'Supporting local communities'), text: t('مساهمات في صيانة طرق فرعية قرب مواقع تنفيذنا، وتوظيف عمالة محلية في المشاريع الإقليمية.', 'Contributing to the maintenance of secondary roads near our sites, and hiring local labour on regional projects.'), stat: '12', statL: t('مبادرة مجتمعية منذ التأسيس', 'community initiatives since founding') },
  ]

  const TIMELINE = [
    { year: '2020', tag: t('برنامج تدريب', 'Training program'), title: t('إطلاق برنامج التدريب الداخلي للمهندسين الجدد', 'Launching the in-house training program for new engineers'), text: t('بالشراكة مع كلية التقنية بالرياض — 12 متدرباً في الدفعة الأولى، 9 منهم التحقوا بالشركة بعد التخرج.', 'In partnership with Riyadh Technical College — 12 trainees in the first cohort, 9 of whom joined the company after graduation.') },
    { year: '2022', tag: t('دعم مجتمعي', 'Community support'), title: t('صيانة طرق فرعية في قرى قريبة من موقع طريق الوصول', 'Maintaining secondary roads in villages near an access-road site'), text: t('مساهمة طوعية من فريق المشروع لصيانة 8 كيلومترات من الطرق الفرعية المتضررة قرب موقع التنفيذ.', 'A voluntary effort by the project team to maintain 8 km of damaged secondary roads near the site.') },
    { year: '2024', tag: t('توطين الوظائف', 'Job localization'), title: t('ترقية أول مهندسة سعودية لمنصب مدير جودة وسلامة', 'Promoting the first Saudi female engineer to Quality & Safety Manager'), text: t('جزء من سياسة الشركة لتوسيع فرص الترقّي للكوادر السعودية في الأدوار القيادية الفنية.', "Part of the company's policy to expand promotion opportunities for Saudi talent in technical leadership roles.") },
    { year: '2025', tag: t('برنامج تدريب', 'Training program'), title: t('توسيع برنامج التدريب ليشمل تخصص الجسور الخرسانية', 'Expanding the training program to include concrete bridges'), text: t('استجابة لنمو الشركة في تنفيذ الجسور — برنامج متخصص بالتعاون مع جامعة الملك سعود.', 'In response to the company’s growth in bridge construction — a specialised program in cooperation with King Saud University.') },
  ]

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#csr" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('عن الشركة', 'About'), onClick: () => navigate('about') }, { label: t('المسؤولية الاجتماعية', 'Social Responsibility') }]}
        title={t('المسؤولية', 'Social')}
        titleLight={t('الاجتماعية', 'Responsibility')}
        subtitle={t('نبني الطرق التي تربط المملكة — ونستثمر في الكوادر السعودية التي تبنيها معنا.', 'We build the roads that connect the Kingdom — and invest in the Saudi talent that builds them with us.')}
      />

      {/* شريط المؤشرات */}
      <section style={{ background: GOLD }}>
        <ScrollReveal scrub>
          <div className="mx-auto grid grid-cols-2 lg:grid-cols-4" style={{ maxWidth: '1500px' }}>
            {KPIS.map((k, i) => (
              <div key={i} data-reveal className="kpi-cell" style={{ padding: 'clamp(2rem, 3.5vw, 3rem) clamp(1.2rem, 2vw, 1.8rem)', textAlign: 'start' }}>
                <div data-counter={k.n} style={{ fontFamily: FONT, fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 500, color: INK, lineHeight: 1 }}>{k.n}</div>
                <div style={{ fontFamily: FONT, fontSize: 'clamp(0.82rem, 0.95vw, 0.92rem)', fontWeight: 500, color: 'rgba(27,27,28,0.85)', marginTop: '0.7rem', lineHeight: 1.5 }}>{k.l}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* المقدمة */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px) clamp(2.5rem, 4vw, 3rem)' }}>
        <ScrollReveal scrub>
          <div data-reveal style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'start' }}>
            <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('التزامنا المجتمعي', 'Our community commitment')}</span>
            <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 500, color: INK, lineHeight: 1.3, margin: '0 0 1rem' }}>{t('متخصص في الطرق والجسور — ', 'Specialists in roads and bridges — ')}<span style={{ color: 'var(--color-ink-soft)' }}>{t('ومؤمن بمن يبنيها', 'believers in those who build them')}</span></h2>
            <p style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)', color: BODY, lineHeight: 1.95, margin: 0 }}>{t('مسؤوليتنا الاجتماعية ليست برنامجاً تسويقياً عاماً — بل ممارسات محددة تخدم تخصصنا: توطين الوظائف الهندسية والفنية، تدريب الكوادر السعودية على تقنيات الطرق والجسور، ودعم المجتمعات القريبة من مواقع تنفيذنا.', 'Our social responsibility is not a generic marketing program — but specific practices that serve our specialty: localizing engineering and technical jobs, training Saudi talent on road and bridge techniques, and supporting communities near our sites.')}</p>
          </div>
        </ScrollReveal>
      </section>

      {/* المحاور */}
      <section style={{ background: 'var(--color-surface)', padding: '0 clamp(1.5rem, 6vw, 120px) clamp(3.5rem, 7vw, 7rem)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-cascade className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 'clamp(1.2rem, 2.5vw, 2rem)' }}>
              {PILLARS.map((p) => (
                <div key={p.title} style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW, padding: 'clamp(2rem, 3vw, 2.6rem)', textAlign: 'start' }}>
                  <div style={{ marginBottom: '1.4rem' }}>
                    <svg viewBox="0 0 48 48" fill="none" width="46" height="46"><path d="M24 6L8 14v10c0 10 7 16 16 18 9-2 16-8 16-18V14L24 6z" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <h4 style={{ fontFamily: FONT, fontSize: '1.15rem', fontWeight: 500, color: INK, margin: '0 0 0.8rem' }}>{p.title}</h4>
                  <p style={{ fontFamily: FONT, fontSize: '0.92rem', color: MUTED, lineHeight: 1.75, margin: '0 0 1.2rem' }}>{p.text}</p>
                  <div className="flex items-baseline" style={{ gap: '0.6rem', borderTop: '1px solid rgba(17,17,17,0.1)', paddingTop: '1rem' }}>
                    <span data-counter={p.stat} style={{ fontFamily: FONT, fontSize: '1.6rem', fontWeight: 500, color: INK }}>{p.stat}</span>
                    <span style={{ fontFamily: FONT, fontSize: '0.85rem', color: BODY }}>{p.statL}</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* تفصيل السعودة */}
      <section style={{ background: 'var(--color-surface)', borderTop: '1px solid rgba(17,17,17,0.08)', padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-reveal className="grid grid-cols-1 lg:grid-cols-2" style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW }}>
              <div style={{ padding: 'clamp(2.2rem, 4vw, 3rem)', textAlign: 'start' }}>
                <div style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 500, color: '#8a8a8a', letterSpacing: '0.06em', marginBottom: '0.9rem' }}>{t('السعودة — التزام يخدم رؤية 2030', 'Saudization — a commitment serving Vision 2030')}</div>
                <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem, 2.2vw, 1.8rem)', fontWeight: 500, color: INK, margin: '0 0 1rem' }}>{t('62% نسبة سعودة في الوظائف الفنية والهندسية', '62% Saudization in technical and engineering roles')}</h3>
                <p style={{ fontFamily: FONT, fontSize: '0.95rem', color: BODY, lineHeight: 1.85, margin: '0 0 1rem' }}>{t('نسبتنا الحالية تتجاوز المتوسط المطلوب في قطاع المقاولات ببيئتنا، ونستهدف الوصول إلى 70% خلال 3 سنوات عبر برنامج التدريب الداخلي وتوسيع فرص الترقّي للكوادر السعودية.', 'Our current rate exceeds the required average in the contracting sector for our category, and we aim to reach 70% within 3 years through the in-house training program and expanded promotion opportunities for Saudi talent.')}</p>
                <p style={{ fontFamily: FONT, fontSize: '0.95rem', color: BODY, lineHeight: 1.85, margin: 0 }}>{t('هذا الالتزام ليس فقط رقماً تنظيمياً — بل جزء من فلسفتنا في بناء خبرة وطنية متراكمة في تخصص الطرق والجسور.', 'This commitment is not just a regulatory number — but part of our philosophy of building cumulative national expertise in road and bridge construction.')}</p>
              </div>
              {/* الفاصل يصبح أفقياً حين تنهار الشبكة إلى عمود واحد على الموبايل */}
              <div
                className="flex flex-col justify-center border-t border-solid border-[rgba(17,17,17,0.08)] lg:border-t-0 lg:border-s"
                style={{ padding: 'clamp(2.2rem, 4vw, 3rem)' }}
              >
                {[
                  { label: t('النسبة الحالية', 'Current rate'), val: '62%', w: '62%', bg: GOLD, color: INK },
                  { label: t('الهدف 2029', 'Target 2029'), val: '70%', w: '70%', bg: COAL, color: '#fff' },
                ].map((b) => (
                  <div key={b.label} className="flex items-center" style={{ gap: '1rem', marginBottom: '1.4rem' }}>
                    <span style={{ fontFamily: FONT, fontSize: '0.82rem', color: MUTED, width: 110, flexShrink: 0, textAlign: 'start' }}>{b.label}</span>
                    <div style={{ flex: 1, height: 30, background: '#eee', borderRadius: 2, overflow: 'hidden' }}>
                      <div data-bar={b.w} className="flex items-center" style={{ height: '100%', width: b.w, background: b.bg, padding: '0 12px', whiteSpace: 'nowrap' }}>
                        <span style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: 500, color: b.color }}>{b.val}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* الخط الزمني للمبادرات */}
      <section style={{ background: INK, padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '880px' }}>
          <ScrollReveal scrub>
            <div data-reveal style={{ textAlign: 'start', marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
              <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('مبادراتنا عبر السنوات', 'Our initiatives over the years')}</span>
              <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 500, color: '#ffffff', margin: 0 }}>{t('أمثلة حقيقية من سجل مساهمتنا المجتمعية', 'Real examples from our community-contribution record')}</h2>
            </div>
            <div className="flex flex-col">
              {TIMELINE.map((tl, i) => (
                <div key={tl.year} data-rise className="grid grid-cols-[70px_1fr] md:grid-cols-[90px_1fr]" style={{ gap: 'clamp(1.2rem, 2.5vw, 1.8rem)', padding: i === 0 ? '0 0 2rem' : '2rem 0', borderBottom: i < TIMELINE.length - 1 ? '1px solid rgba(255,255,255,0.14)' : 'none', textAlign: 'start' }}>
                  <div style={{ fontFamily: FONT, fontSize: 'clamp(1.5rem, 2.4vw, 2rem)', fontWeight: 500, color: GOLD, lineHeight: 1 }}>{tl.year}</div>
                  <div>
                    <span style={{ fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em', display: 'inline-block', marginBottom: '0.5rem' }}>{tl.tag}</span>
                    <h4 style={{ fontFamily: FONT, fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)', fontWeight: 500, color: '#ffffff', margin: '0 0 0.5rem', lineHeight: 1.4 }}>{tl.title}</h4>
                    <p style={{ fontFamily: FONT, fontSize: '0.92rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, margin: 0 }}>{tl.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Cta1Section
        heading={t('تريدون معرفة المزيد عن برامجنا؟', 'Want to learn more about our programs?')}
        body={t('نرحّب بالشراكات المجتمعية والاستفسارات حول برامج التدريب والتوظيف.', 'We welcome community partnerships and inquiries about our training and hiring programs.')}
        buttonLabel={t('تواصلوا معنا', 'Contact us')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
