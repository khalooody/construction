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
 * QualityPage — «الجودة والسلامة والشهادات» / "Quality, Safety & Certifications".
 * شريط مؤشرات + مقارنة LTIFR + منظومة الجودة + مثال NCR + شبكة الشهادات. ثنائي اللغة.
 */

const INK   = '#1A1A1A'
const BODY  = '#444444'
const MUTED = '#8a8a8a'
const GOLD  = '#F4C20D'
const GREEN = '#5DAE7E'
const HERO_BG = '/head4.webp'

export function QualityPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)
  usePageReveal(root)

  const KPIS = [
    { n: '0.8', l: t('LTIFR — أقل من نصف المعدل العالمي', 'LTIFR — below half the global average') },
    { n: '800K+', l: t('ساعة عمل بلا إصابة (آخر مشروع)', 'work hours injury-free (latest project)') },
    { n: '100%', l: t('حالات NCR معالجة ومُغلقة', 'NCRs resolved and closed') },
    { n: '5', l: t('شهادات واعتمادات سارية', 'valid certificates & accreditations') },
  ]

  const QMS = [
    { title: t('نظام جودة مطبّق فعلياً', 'A quality system applied in practice'), text: t('متابعة يومية على المواقع، لا تدقيق سنوي فقط. كل مرحلة من التنفيذ تخضع لفحص قبل الانتقال للمرحلة التالية.', 'Daily on-site monitoring, not just an annual audit. Every construction stage is inspected before moving to the next.') },
    { title: t('خطة HSE موثّقة ومحدّثة', 'A documented, up-to-date HSE plan'), text: t('ليست جملة عامة — خطة تفصيلية محدّثة سنوياً تغطي كل نوع من مخاطر مواقع الطرق والجسور.', 'Not a generic statement — a detailed, annually updated plan covering every type of road and bridge site hazard.') },
    { title: t('مهندسون معتمدون دولياً', 'Internationally certified engineers'), text: t('مهندس الجودة حاصل على CQE، ومهندس السلامة حاصل على NEBOSH IGC — لا شهادات محلية فقط.', 'Our quality engineer holds a CQE and our safety engineer a NEBOSH IGC — not local certificates only.') },
  ]

  const CERTS = [
    { type: 'ISO CERTIFICATION', name: 'ISO 9001:2015', desc: t('نظام إدارة الجودة — معتمد من هيئة TÜV لخدمات إدارة الجودة في المنشآت الإنشائية.', 'Quality management system — certified by TÜV for quality management in construction works.'), expiry: t('ديسمبر 2027', 'December 2027') },
    { type: 'CONTRACTOR CLASS', name: t('تصنيف مقاولين — الدرجة الأولى', 'Contractor Classification — Grade One'), desc: t('تصنيف وزارة الشؤون البلدية والقروية للمقاولين في تخصص الطرق والجسور.', 'Ministry of Municipal & Rural Affairs classification for road and bridge contractors.'), expiry: t('مارس 2027', 'March 2027') },
    { type: 'COMMERCIAL REG.', name: t('السجل التجاري', 'Commercial Registration'), desc: t('سجل تجاري ساري المفعول صادر من وزارة التجارة — المملكة العربية السعودية.', 'Valid commercial registration issued by the Ministry of Commerce — Saudi Arabia.'), expiry: t('مارس 2027', 'March 2027') },
    { type: 'TAX & ZAKAT', name: t('شهادة الزكاة والضريبة', 'Zakat & Tax Certificate'), desc: t('شهادة سارية من هيئة الزكاة والضريبة والجمارك تثبت سلامة الوضع الضريبي.', 'A valid certificate from the Zakat, Tax and Customs Authority confirming tax standing.'), expiry: t('ديسمبر 2026', 'December 2026') },
    { type: 'INDUSTRY MEMBER', name: t('عضوية الهيئة السعودية للمقاولين', 'Saudi Contractors Authority Membership'), desc: t('عضوية فعّالة تُثبت الانضباط المهني والالتزام بمعايير القطاع.', 'Active membership demonstrating professional discipline and sector compliance.'), expiry: t('يونيو 2027', 'June 2027') },
    { type: 'SOCIAL INSURANCE', name: t('شهادة التأمينات الاجتماعية', 'Social Insurance Certificate'), desc: t('التزام كامل بسجلات التأمينات الاجتماعية لجميع الموظفين والعمالة.', 'Full compliance with social insurance records for all employees and workers.'), expiry: t('يناير 2027', 'January 2027') },
  ]

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#quality" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('الجودة والسلامة', 'Quality & Safety') }]}
        title={t('الجودة والسلامة', 'Quality & Safety')}
        titleLight={t('والشهادات', '& Certifications')}
        subtitle={t('شهادة ISO وحدها ورقة — هنا الدليل التطبيقي الكامل: أرقام موثّقة، أمثلة حقيقية، وشهادات سارية يمكن التحقق منها.', 'An ISO certificate alone is just paper — here is the full practical evidence: documented numbers, real examples, and valid, verifiable certificates.')}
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

      {/* قسم السلامة */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-reveal style={{ textAlign: 'start', maxWidth: '680px', marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
              <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('الجودة والسلامة', 'Quality & Safety')}</span>
              <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)', fontWeight: 500, color: INK, margin: '0 0 1rem' }}>{t('أرقام تتحدث، لا شعارات', 'Numbers that speak, not slogans')}</h2>
              <p style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)', color: BODY, lineHeight: 1.85, margin: 0 }}>{t('أي شركة تستطيع كتابة «السلامة أولويتنا» — الفرق الحقيقي يظهر في الأرقام المقارنة بالمعدل العالمي، وفي كيفية التعامل مع المشاكل عند حدوثها.', 'Any company can write “safety is our priority” — the real difference shows in the numbers compared with the global average, and in how problems are handled when they occur.')}</p>
            </div>

            {/* بطاقات منظومة الجودة */}
            <div data-cascade className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 'clamp(1.2rem, 2.5vw, 1.5rem)', marginBottom: '1.5rem' }}>
              {QMS.map((c) => (
                <div key={c.title} style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW, padding: 'clamp(1.8rem, 2.5vw, 2.2rem)', textAlign: 'start' }}>
                  <div style={{ marginBottom: '1.2rem' }}>
                    <svg viewBox="0 0 44 44" fill="none" width="44" height="44"><circle cx="22" cy="22" r="17" stroke={GOLD} strokeWidth="2.5" /><path d="M15 22l5 5 9-11" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <h4 style={{ fontFamily: FONT, fontSize: '1.1rem', fontWeight: 500, color: INK, margin: '0 0 0.6rem' }}>{c.title}</h4>
                  <p style={{ fontFamily: FONT, fontSize: '0.9rem', color: MUTED, lineHeight: 1.7, margin: 0 }}>{c.text}</p>
                </div>
              ))}
            </div>

            {/* مثال NCR */}
            <div data-reveal style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', borderInlineEnd: `3px solid ${GOLD}`, boxShadow: CARD_SHADOW, padding: 'clamp(2rem, 3vw, 2.6rem)', textAlign: 'start' }}>
              <div style={{ fontFamily: FONT, fontSize: '0.75rem', fontWeight: 500, color: '#8a8a8a', letterSpacing: '0.06em', marginBottom: '0.9rem' }}>{t('مثال تطبيقي حقيقي — NCR', 'A real-world example — NCR')}</div>
              <h4 style={{ fontFamily: FONT, fontSize: '1.1rem', fontWeight: 500, color: INK, margin: '0 0 0.8rem' }}>{t('مشروع طريق الرياض الدائري — 2024', 'Riyadh Ring Road project — 2024')}</h4>
              <p style={{ fontFamily: FONT, fontSize: '0.95rem', color: BODY, lineHeight: 1.8, margin: 0 }}>{t('رُصدت 6 حالات عدم مطابقة في أعمال الخرسانة خلال مرحلة الصب — تم اكتشافها عبر الفحص اليومي الروتيني. عولجت جميع الحالات وأُغلقت بتقارير موثّقة خلال 48 ساعة من الرصد، دون أي تأثير على الجدول الزمني للمشروع.', 'Six non-conformances were recorded in concrete works during the casting stage — caught through routine daily inspection. All were resolved and closed with documented reports within 48 hours of detection, with no impact on the project schedule.')}</p>
              <div className="flex flex-wrap" style={{ gap: '2rem', marginTop: '1.2rem', paddingTop: '1.2rem', borderTop: '1px solid rgba(17,17,17,0.1)' }}>
                {[
                  { n: '6', l: t('حالات NCR مرصودة', 'NCRs recorded') },
                  { n: '48', l: t('ساعة — وقت المعالجة', 'hours — resolution time') },
                  { n: '0', l: t('تأثير على الجدول الزمني', 'impact on schedule') },
                ].map((m) => (
                  <div key={m.l}>
                    <div data-counter={m.n} style={{ fontFamily: FONT, fontSize: '1.5rem', fontWeight: 500, color: INK }}>{m.n}</div>
                    <div style={{ fontFamily: FONT, fontSize: '0.85rem', color: BODY, marginTop: '0.3rem', lineHeight: 1.5 }}>{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* الشهادات */}
      <section style={{ background: INK, padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-reveal style={{ textAlign: 'start', maxWidth: '680px', marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
              <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('الشهادات والاعتمادات', 'Certificates & Accreditations')}</span>
              <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', fontWeight: 500, color: '#ffffff', margin: 0 }}>{t('وثائق سارية يمكن التحقق منها', 'Valid, verifiable documents')}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}>
              {CERTS.map((c) => (
                <div key={c.name} data-rise style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                  <div style={{ padding: 'clamp(1.4rem, 2vw, 1.7rem)', textAlign: 'start' }}>
                    <div className="flex items-center justify-between" style={{ gap: '0.75rem', marginBottom: '0.9rem' }}>
                      <div style={{ fontFamily: FONT, fontSize: '0.7rem', fontWeight: 500, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em' }} dir="ltr">{c.type}</div>
                      <div className="flex items-center" style={{ gap: 6, background: 'rgba(93,174,126,0.16)', border: '1px solid rgba(93,174,126,0.4)', padding: '4px 10px', borderRadius: 2, flexShrink: 0 }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: GREEN }} />
                        <span style={{ fontFamily: FONT, fontSize: '0.7rem', fontWeight: 500, color: GREEN }}>{t('سارية', 'Valid')}</span>
                      </div>
                    </div>
                    <h4 style={{ fontFamily: FONT, fontSize: '1.1rem', fontWeight: 500, color: '#ffffff', margin: '0 0 0.6rem' }}>{c.name}</h4>
                    <p style={{ fontFamily: FONT, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, margin: '0 0 1rem' }}>{c.desc}</p>
                    <div className="flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '0.9rem' }}>
                      <span style={{ fontFamily: FONT, fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)' }}>{t('تاريخ الانتهاء', 'Expiry date')}</span>
                      <span style={{ fontFamily: FONT, fontSize: '0.8rem', fontWeight: 500, color: GOLD }}>{c.expiry}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Cta1Section
        heading={t('تحتاجون نسخاً موثّقة من شهاداتنا؟', 'Need certified copies of our certificates?')}
        body={t('نرسل حزمة كاملة من الشهادات السارية ضمن ملف PQ — جاهزة للإرفاق المباشر في مناقصتكم.', 'We send a full package of valid certificates within a PQ file — ready to attach directly to your tender.')}
        buttonLabel={t('طلب حزمة الشهادات', 'Request the certificates package')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
