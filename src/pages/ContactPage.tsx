import { useRef, useState } from 'react'
import { SiteNavbar } from '@/components/SiteNavbar'
import { PageHero } from '@/components/PageHero'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { useT, useLang } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { CARD_SHADOW } from '@/lib/ui'

/**
 * ContactPage — «تواصل معنا» / "Contact us".
 * قنوات تواصل + بطاقة المكتب + نموذج استفسار. ثنائي اللغة (info@nationalshield.sa).
 */

const INK   = '#1A1A1A'
const MUTED = '#8a8a8a'
const GOLD  = '#F4C20D'
const GOLD_DEEP = '#D9AE25'
const COPPER = '#8a8a8a'
const LINE  = 'rgba(17,17,17,0.12)'
const HERO_BG = '/damam-opening.webp'

/** موقع المكتب الرئيسي — إحداثيات مستخرجة من رابط خرائط جوجل المعتمد. */
const MAP_COORDS = '24.675746,46.739762'
const MAP_LINK = 'https://maps.app.goo.gl/BUtLTrxu9AjyvBZQ9'

function ChannelIcon({ name }: { name: 'phone' | 'mail' | 'chart' }) {
  const c = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: GOLD, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (name === 'phone') return (<svg {...c}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>)
  if (name === 'mail') return (<svg {...c}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="M22 6l-10 7L2 6" /></svg>)
  return (<svg {...c}><path d="M3 3v18h18M9 17V9M13 17V5M17 17v-7" /></svg>)
}

export function ContactPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const { lang } = useLang()
  const root = useRef<HTMLDivElement>(null)
  const [sent, setSent] = useState(false)

  const CHANNELS = [
    { label: t('الهاتف', 'Phone'), value: '+966 11 000 0000', href: 'tel:+96611000000', note: t('الأحد إلى الخميس — 8 ص إلى 5 م', 'Sunday to Thursday — 8 AM to 5 PM'), icon: 'phone' as const },
    { label: t('البريد الإلكتروني', 'Email'), value: 'info@nationalshield.sa', href: 'mailto:info@nationalshield.sa', note: t('رد خلال 24 ساعة عمل', 'Reply within 24 business hours'), icon: 'mail' as const },
    { label: t('علاقات المستثمرين', 'Investor Relations'), value: 'investors@nationalshield.sa', href: 'mailto:investors@nationalshield.sa', note: t('للاستفسارات المالية والاستثمارية', 'For financial and investment inquiries'), icon: 'chart' as const },
  ]

  const ENQUIRY_TYPES = [
    t('طلب عرض فني لمناقصة', 'Request a technical proposal for a tender'),
    t('استفسار عن مشروع جارٍ', 'Inquiry about an ongoing project'),
    t('طلب ملف تأهيل (PQ)', 'Request a pre-qualification (PQ) file'),
    t('استفسار من مستثمر', 'Investor inquiry'),
    t('التوظيف والانضمام للفريق', 'Careers and joining the team'),
    t('استفسار آخر', 'Other inquiry'),
  ]

  const inputStyle: React.CSSProperties = {
    fontFamily: FONT, fontSize: '0.95rem', padding: '0.8rem 1rem', width: '100%',
    background: 'var(--color-surface)', border: `1px solid ${LINE}`, borderRadius: 2, color: INK,
  }
  const labelStyle: React.CSSProperties = { fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, marginBottom: '0.5rem', display: 'block' }

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        focus="bottom"
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('تواصل معنا', 'Contact us') }]}
        title={t('تواصلوا معنا', 'Contact us')}
        subtitle={t('سواء كنتم جهة حكومية، أو مشروع رؤية 2030، أو مستثمراً — فريقنا يرد خلال 24 ساعة.', 'Whether you are a government entity, a Vision 2030 project, or an investor — our team replies within 24 hours.')}
      />

      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.3fr]" style={{ maxWidth: '1400px', gap: 'clamp(2.5rem, 4vw, 4rem)', alignItems: 'start' }}>

          {/* القنوات */}
          <ScrollReveal scrub>
            <div className="flex flex-col" style={{ gap: '1rem' }}>
              {CHANNELS.map((ch) => (
                <a key={ch.label} data-reveal href={ch.href} className="flex items-start" style={{ gap: '1.1rem', background: 'var(--color-surface)', border: `1px solid ${LINE}`, boxShadow: CARD_SHADOW, padding: '1.5rem 1.6rem', textDecoration: 'none', textAlign: 'start' }}>
                  <span className="flex shrink-0 items-center justify-center" style={{ width: 46, height: 46, background: 'rgba(240,197,60,0.12)', borderRadius: 4 }}>
                    <ChannelIcon name={ch.icon} />
                  </span>
                  <span>
                    <span style={{ display: 'block', fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, color: COPPER, letterSpacing: '0.05em', marginBottom: '0.4rem' }}>{ch.label}</span>
                    <span style={{ display: 'block', fontFamily: FONT, fontSize: '1rem', fontWeight: 500, color: INK, marginBottom: '0.25rem' }}>{ch.value}</span>
                    <span style={{ display: 'block', fontFamily: FONT, fontSize: '0.82rem', color: MUTED }}>{ch.note}</span>
                  </span>
                </a>
              ))}

              {/* بطاقة المكتب */}
              <div data-reveal style={{ background: 'var(--color-surface)', border: `1px solid ${LINE}`, boxShadow: CARD_SHADOW, overflow: 'hidden', marginTop: '0.4rem' }}>
                <div style={{ height: 220, background: 'var(--color-surface)' }}>
                  <iframe
                    src={`https://www.google.com/maps?q=${MAP_COORDS}&hl=${lang}&z=16&output=embed`}
                    title={t('موقع المكتب الرئيسي على الخريطة', 'Head office location on the map')}
                    className="h-full w-full"
                    style={{ border: 0, display: 'block' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div style={{ padding: '1.5rem 1.6rem', textAlign: 'start' }}>
                  <div style={{ fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, color: COPPER, letterSpacing: '0.05em', marginBottom: '0.7rem' }}>{t('المكتب الرئيسي', 'Head Office')}</div>
                  <h4 style={{ fontFamily: FONT, fontSize: '1.05rem', fontWeight: 500, color: INK, margin: '0 0 0.5rem' }}>{t('الرياض، المملكة العربية السعودية', 'Riyadh, Saudi Arabia')}</h4>
                  <p style={{ fontFamily: FONT, fontSize: '0.88rem', color: MUTED, lineHeight: 1.65, margin: '0 0 1rem' }}>{t('طريق الملك فهد، حي العليا، الرياض 12333', 'King Fahd Road, Al-Olaya District, Riyadh 12333')}</p>
                  <div className="flex items-center justify-between" style={{ borderTop: `1px solid ${LINE}`, paddingTop: '0.9rem', fontFamily: FONT, fontSize: '0.82rem' }}>
                    <span style={{ color: MUTED }}>{t('ساعات العمل', 'Working hours')}</span>
                    <span style={{ color: INK, fontWeight: 500 }} dir="ltr">8:00 AM — 5:00 PM</span>
                  </div>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center"
                    style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: 500, color: INK, textDecoration: 'none', gap: '0.4rem', borderBottom: `2px solid ${GOLD}`, paddingBottom: '2px', marginTop: '1rem' }}
                  >
                    {t('فتح الموقع في خرائط جوجل', 'Open in Google Maps')}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6M10 14L21 3" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* النموذج */}
          <ScrollReveal scrub>
            <div data-reveal style={{ background: 'var(--color-surface)', border: `1px solid ${LINE}`, boxShadow: CARD_SHADOW, padding: 'clamp(2rem, 4vw, 3rem)' }}>
              <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem, 2.2vw, 1.7rem)', fontWeight: 500, color: INK, margin: '0 0 0.5rem', textAlign: 'start' }}>{t('أرسلوا استفساركم', 'Send us your inquiry')}</h3>
              <p style={{ fontFamily: FONT, fontSize: '0.92rem', color: MUTED, margin: '0 0 2rem', textAlign: 'start' }}>{t('حدّدوا طبيعة استفساركم لنوجّهكم للفريق المناسب فوراً.', 'Tell us the nature of your inquiry so we can route you to the right team straight away.')}</p>

              {sent ? (
                <div style={{ background: 'rgba(240,197,60,0.1)', border: `1px solid ${GOLD}`, padding: '1.4rem 1.6rem', textAlign: 'start', fontFamily: FONT, color: INK, lineHeight: 1.7 }}>
                  {t('شكراً لتواصلكم. وصلتنا رسالتكم وسيردّ عليكم فريقنا خلال 24 ساعة عمل.', 'Thank you for reaching out. We have received your message and our team will respond within 24 business hours.')}
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} style={{ textAlign: 'start' }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.1rem', marginBottom: '1.1rem' }}>
                    <div><label style={labelStyle}>{t('الاسم الكامل', 'Full name')}</label><input type="text" placeholder={t('مثال: أحمد العتيبي', 'e.g. Ahmed Al-Otaibi')} style={inputStyle} required /></div>
                    <div><label style={labelStyle}>{t('اسم الجهة / الشركة', 'Organization / company')}</label><input type="text" placeholder={t('مثال: وزارة النقل', 'e.g. Ministry of Transport')} style={inputStyle} /></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.1rem', marginBottom: '1.1rem' }}>
                    <div><label style={labelStyle}>{t('البريد الإلكتروني', 'Email')}</label><input type="email" placeholder="example@domain.com" style={inputStyle} required /></div>
                    <div><label style={labelStyle}>{t('رقم الهاتف', 'Phone number')}</label><input type="tel" placeholder="05XXXXXXXX" style={inputStyle} /></div>
                  </div>
                  <div style={{ marginBottom: '1.1rem' }}>
                    <label style={labelStyle}>{t('نوع الاستفسار', 'Inquiry type')}</label>
                    <select style={{ ...inputStyle, appearance: 'none' }} defaultValue={ENQUIRY_TYPES[0]}>
                      {ENQUIRY_TYPES.map((ty) => <option key={ty}>{ty}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom: '1.4rem' }}>
                    <label style={labelStyle}>{t('رسالتكم', 'Your message')}</label>
                    <textarea placeholder={t('أخبرونا بتفاصيل مشروعكم أو استفساركم...', 'Tell us the details of your project or inquiry...')} rows={5} style={{ ...inputStyle, resize: 'vertical', minHeight: 110 }} />
                  </div>
                  <button
                    type="submit"
                    onMouseEnter={(e) => { e.currentTarget.style.background = GOLD_DEEP }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = GOLD }}
                    className="inline-flex w-full items-center justify-center"
                    style={{ background: GOLD, color: INK, border: `1px solid ${GOLD}`, padding: '0.95rem 0', fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer', transition: 'background 0.3s ease' }}
                  >
                    {t('إرسال الرسالة', 'Send message')}
                  </button>
                  <p style={{ fontFamily: FONT, fontSize: '0.78rem', color: MUTED, marginTop: '1rem' }}>{t('نرد على جميع الاستفسارات خلال 24 ساعة عمل.', 'We respond to all inquiries within 24 business hours.')}</p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer3Section />
    </div>
  )
}
