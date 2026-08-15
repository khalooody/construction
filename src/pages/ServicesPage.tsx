import { useRef } from 'react'
import { useGSAP } from '@/lib/register-gsap'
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
 * ServicesPage — «خدماتنا» / "Services" (درع الوطن للمقاولات)
 * ثلاثة تخصصات (طرق/جسور/تقاطعات) + منهجية العمل + آراء العملاء. ثنائي اللغة.
 */

const INK   = '#1A1A1A'
const BODY  = '#444444'
const MUTED = '#8a8a8a'
const GOLD  = '#F4C20D'
const HERO_BG = '/head2.webp'

type Service = {
  id: 'road' | 'bridge' | 'inter'
  num: string
  title: string
  intro: string
  scope: string[]
  tags: string[]
  stats: Array<{ n: string; l: string }>
  media: 'road' | 'bridge' | 'inter'
}

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
      <circle cx="10" cy="10" r="9" stroke={GOLD} strokeWidth="1.5" />
      <path d="M6 10l3 3 5-6" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** نفس صور قسم «تخصصنا هو ميزتنا التنافسية» في الصفحة الرئيسية (Service2Section). */
const MEDIA: Record<'road' | 'bridge' | 'inter', { src: string; pos: string; alt: { ar: string; en: string } }> = {
  road:   { src: '/building-road.webp',   pos: '50% 62%', alt: { ar: 'أعمال رصف أسفلتي على طريق سريع', en: 'Asphalt paving works on a highway' } },
  bridge: { src: '/building-bridge.webp', pos: '50% 72%', alt: { ar: 'تنفيذ هيكل خرساني في موقع إنشاءات', en: 'Concrete structure works on a construction site' } },
  inter:  { src: '/4-crosses.webp',       pos: '50% 50%', alt: { ar: 'تبادل مروري متعدد المستويات ليلاً', en: 'Multi-level traffic interchange at night' } },
}

function ServiceMedia({ kind }: { kind: 'road' | 'bridge' | 'inter' }) {
  const t = useT()
  const m = MEDIA[kind]
  return (
    <img
      src={m.src}
      alt={t(m.alt.ar, m.alt.en)}
      className="h-full w-full object-cover"
      style={{ objectPosition: m.pos }}
      loading="lazy"
      decoding="async"
    />
  )
}

export function ServicesPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const root = useRef<HTMLDivElement>(null)
  usePageReveal(root)

  const SERVICES: Service[] = [
    {
      id: 'road', num: '01 / 03', media: 'road',
      title: t('إنشاء الطرق السريعة والإقليمية', 'Highway & Regional Road Construction'),
      intro: t('من أعمال الحفر والردم إلى الرصف النهائي — ننفّذ كل طبقة في الطريق بمعايير الهيئة السعودية للمواصفات (SASO) ومتطلبات هيئة الطرق، مع التزام صارم بالجدول الزمني.', 'From earthworks to the final wearing course — we build every road layer to SASO standards and Roads General Authority requirements, with strict schedule commitment.'),
      scope: [
        t('أعمال الحفر والردم وتسوية الطبقات الترابية', 'Earthworks, backfilling and subgrade leveling'),
        t('طبقات الأساس والأساس الفرعي (Sub-base & Base Course)', 'Sub-base and base courses'),
        t('الرصف الأسفلتي بطبقتيه الرابطة والسطحية', 'Asphalt paving (binder + wearing courses)'),
        t('أنظمة الصرف السطحي وتصريف مياه الأمطار', 'Surface drainage and stormwater systems'),
        t('العلامات الأرضية والإشارات المرورية وإضاءة الطريق', 'Road markings, traffic signs and lighting'),
      ],
      tags: ['SASO COMPLIANT', '2-8 LANES', 'ROADS AUTHORITY SPEC'],
      stats: [
        { n: t('420 كم', '420 km'), l: t('منفّذة حتى الآن', 'delivered to date') },
        { n: '6', l: t('مشاريع طرق', 'road projects') },
        { n: '95%', l: t('تسليم بالوقت المحدد', 'on-time delivery') },
      ],
    },
    {
      id: 'bridge', num: '02 / 03', media: 'bridge',
      title: t('تنفيذ الجسور الخرسانية والعلوية', 'Concrete & Elevated Bridge Construction'),
      intro: t('من التصميم الإنشائي إلى الصب النهائي — ننفّذ جسوراً مسبقة الإجهاد وخرسانة مسلّحة تتحمّل أعلى معايير الحمولة والمتانة، بإشراف مهندسين إنشائيين معتمدين.', 'From structural design to final casting — we deliver pre-stressed and reinforced concrete bridges built for the highest load and durability standards, under certified structural engineers.'),
      scope: [
        t('التصميم الإنشائي ومراجعة الحمولات والأحمال الزلزالية', 'Structural design and review of loads and seismic forces'),
        t('أعمال الأساسات العميقة ودق الخوازيق', 'Deep foundations and pile driving'),
        t('صب الركائز والدعامات الخرسانية', 'Casting of piers and concrete abutments'),
        t('تركيب الكمرات مسبقة الإجهاد ومدّ الكوابل', 'Installing pre-stressed girders and tendons'),
        t('اختبارات تحمّل الجسر والتسليم النهائي', 'Bridge load testing and final handover'),
      ],
      tags: ['PRE-STRESSED CONCRETE', 'UP TO 500M SPAN', 'SEISMIC COMPLIANT'],
      stats: [
        { n: '12', l: t('جسراً منفذاً', 'bridges delivered') },
        { n: t('480 م', '480 m'), l: t('أطول جسر منفّذ', 'longest bridge built') },
      ],
    },
    {
      id: 'inter', num: '03 / 03', media: 'inter',
      title: t('التقاطعات والتبادلات المرورية', 'Interchanges & Traffic Junctions'),
      intro: t('تصميم وتنفيذ التبادلات المرورية متعددة المستويات — حيث تتقاطع تخصصات الطرق والجسور معاً في حلول معقدة تحتاج تنسيقاً هندسياً دقيقاً.', 'Designing and building multi-level interchanges — where road and bridge disciplines meet in complex solutions requiring precise engineering coordination.'),
      scope: [
        t('دراسات حركة المرور ونمذجة الطاقة الاستيعابية', 'Traffic studies and capacity modeling'),
        t('تصميم التبادلات متعددة المستويات (Interchanges)', 'Multi-level interchange design'),
        t('تنفيذ الجسور والأنفاق ضمن التقاطع', 'Building bridges and tunnels within the junction'),
        t('إدارة المرور المؤقت أثناء التنفيذ بدون إغلاق كامل', 'Temporary traffic management without full closure'),
        t('تنسيق العمل المباشر مع المرور والجهات المعنية', 'Direct coordination with traffic and stakeholders'),
      ],
      tags: ['MULTI-LEVEL DESIGN', 'ZERO FULL CLOSURE', 'TRAFFIC MODELING'],
      stats: [
        { n: '5', l: t('تبادلات منفذة', 'interchanges delivered') },
        { n: '4', l: t('اتجاهات — الأكبر', 'directions — the largest') },
      ],
    },
  ]

  const PROCESS = [
    { n: '01', t: t('الدراسة الفنية', 'Technical study'), d: t('تحليل الموقع والمتطلبات وإعداد عرض فني مفصّل', 'Site and requirements analysis and a detailed technical proposal') },
    { n: '02', t: t('التصميم والاعتماد', 'Design & approval'), d: t('تصميم إنشائي معتمد من مهندسين مرخّصين', 'Structural design approved by licensed engineers') },
    { n: '03', t: t('التعبئة والتجهيز', 'Mobilization'), d: t('حشد المعدات والفرق وفق الجدول الزمني المعتمد', 'Deploying equipment and teams per the approved schedule') },
    { n: '04', t: t('التنفيذ الميداني', 'Field execution'), d: t('تنفيذ مرحلي مع تقارير جودة وسلامة دورية', 'Phased execution with regular quality and safety reports') },
    { n: '05', t: t('التسليم والضمان', 'Handover & warranty'), d: t('اختبارات نهائية وشهادة إتمام رسمية موثّقة', 'Final testing and a documented official completion certificate') },
  ]

  const TESTIMONIALS = [
    { quote: t('التزامهم بالجدول الزمني في طريق الرياض الدائري كان دقيقاً — سُلّم المشروع قبل الموعد بثلاثة أسابيع دون أي تنازل في الجودة.', 'Their schedule commitment on the Riyadh Ring Road was precise — the project was delivered three weeks early with no compromise on quality.'), who: t('وزارة النقل والخدمات اللوجستية', 'Ministry of Transport & Logistics'), role: t('مدير المشروع — قطاع الطرق', 'Project Manager — Roads') },
    { quote: t('تنسيق هندسي دقيق على جسر معقد فوق خط السكة الحديدية، مع تواصل واضح في كل مرحلة من التنفيذ.', 'Precise engineering coordination on a complex bridge over the railway, with clear communication at every stage.'), who: t('هيئة الطرق والنقل', 'Roads General Authority'), role: t('مهندس إشراف — قطاع الجسور', 'Supervision Engineer — Bridges') },
    { quote: t('فريق متخصص يفهم طبيعة موقعنا الصحراوي وتحدياته منذ اليوم الأول — تنفيذ بلا تأخير في بيئة معقدة.', 'A specialised team that understood our desert site and its challenges from day one — execution without delay in a complex environment.'), who: t('مشروع NEOM', 'NEOM'), role: t('مدير البنية التحتية', 'Infrastructure Director') },
  ]

  useGSAP(() => {
    const el = root.current
    if (!el) return
    const links = el.querySelectorAll<HTMLAnchorElement>('[data-snav]')
    const onScroll = () => {
      let current = ''
      SERVICES.forEach((s) => {
        const sec = document.getElementById(s.id)
        if (!sec) return
        const r = sec.getBoundingClientRect()
        if (r.top <= 150 && r.bottom >= 150) current = s.id
      })
      links.forEach((a) => {
        const active = a.getAttribute('data-snav') === current
        a.style.color = active ? GOLD : MUTED
        a.style.borderBottomColor = active ? GOLD : 'transparent'
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, { scope: root })

  const jumpTo = (id: string) => {
    const sec = document.getElementById(id)
    const lenis = (window as Window & { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis
    if (sec) {
      if (lenis) lenis.scrollTo(sec, { offset: -90 })
      else sec.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#services" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      <PageHero
        bg={HERO_BG}
        crumbs={[{ label: t('الرئيسية', 'Home'), onClick: () => navigate('home') }, { label: t('خدماتنا', 'Services') }]}
        title={t('خدماتنا', 'Our Services')}
        titleLight={t('— ثلاثة تخصصات، إتقان كامل', '— three specialties, full mastery')}
        subtitle={t('لا نقدّم قائمة طويلة من الخدمات العامة. نتعمّق في ثلاثة مجالات فقط — وهذا ما يجعل كل خدمة منها على مستوى عالٍ.', 'We don’t offer a long list of generic services. We go deep in just three areas — and that is what keeps each one at a high level.')}
      />

      {/* الشريط الفرعي للتنقّل */}
      {/* يتوقّف أسفل الشريط الثابت (+ شريط النموذج) بدل الاختفاء تحته على الموبايل */}
      <div
        className="sticky z-40"
        style={{
          top: 'calc(var(--demo-banner-h, 0px) + var(--navbar-h, 0px))',
          background: 'var(--color-surface)',
          borderBottom: '1px solid rgba(17,17,17,0.08)',
        }}
      >
        <div className="no-scrollbar mx-auto flex gap-1 overflow-x-auto" style={{ maxWidth: '1400px', padding: '0 clamp(1.25rem, 6vw, 120px)' }}>
          {SERVICES.map((s) => (
            <a
              key={s.id}
              data-snav={s.id}
              href={`#${s.id}`}
              onClick={(e) => { e.preventDefault(); jumpTo(s.id) }}
              style={{ fontFamily: FONT, fontSize: 'clamp(0.82rem, 1vw, 0.95rem)', fontWeight: 500, color: MUTED, padding: '1.1rem 1.4rem', whiteSpace: 'nowrap', borderBottom: '3px solid transparent', textDecoration: 'none', transition: 'color 0.2s ease, border-color 0.2s ease' }}
            >
              {s.num.split(' ')[0]} — {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* كتل الخدمات */}
      {SERVICES.map((s, idx) => (
        <section
          key={s.id}
          id={s.id}
          style={{ background: idx % 2 === 0 ? '#ffffff' : '#f4f4f4', borderBottom: '1px solid rgba(17,17,17,0.08)', padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}
        >
          <ScrollReveal scrub>
            <div className={`mx-auto grid grid-cols-1 ${idx % 2 === 0 ? 'lg:grid-cols-[0.85fr_1.15fr]' : 'lg:grid-cols-[1.15fr_0.85fr]'}`} style={{ maxWidth: '1520px', gap: 'clamp(2.5rem, 4vw, 4rem)', alignItems: 'center' }}>
              <div data-reveal style={{ textAlign: 'start', order: idx % 2 === 0 ? 1 : 2 }}>
                <div style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#8a8a8a', letterSpacing: '0.06em', marginBottom: '1rem' }} dir="ltr">{s.num}</div>
                <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)', fontWeight: 500, lineHeight: 1.25, color: INK, margin: '0 0 1.2rem' }}>{s.title}</h2>
                <p style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)', lineHeight: 1.95, color: BODY, margin: '0 0 1.8rem' }}>{s.intro}</p>

                <div style={{ marginBottom: '1.8rem' }}>
                  {s.scope.map((line, i) => (
                    <div key={i} className="flex items-start" style={{ gap: '0.85rem', padding: '0.85rem 0', borderBottom: i < s.scope.length - 1 ? '1px solid rgba(17,17,17,0.1)' : 'none' }}>
                      <Check />
                      <span style={{ fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.05vw, 1rem)', color: INK, lineHeight: 1.6 }}>{line}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap" style={{ gap: '0.5rem', marginBottom: '1.8rem' }}>
                  {s.tags.map((tag) => (
                    <span key={tag} dir="ltr" style={{ fontFamily: FONT, fontSize: '0.72rem', fontWeight: 500, color: MUTED, background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.12)', padding: '0.4rem 0.9rem', letterSpacing: '0.04em' }}>{tag}</span>
                  ))}
                </div>

                {/* عمودان على الموبايل — ثلاثة أعمدة تضغط النص لأقل من 100px */}
                <div className="grid grid-cols-2 sm:grid-cols-3" style={{ gap: '1.2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(17,17,17,0.1)' }}>
                  {s.stats.map((st) => (
                    <div key={st.l}>
                      <div data-counter={st.n} style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem, 2.1vw, 1.8rem)', fontWeight: 500, color: INK }}>{st.n}</div>
                      <div style={{ fontFamily: FONT, fontSize: 'clamp(0.85rem, 2.4vw, 1rem)', fontWeight: 500, color: BODY, marginTop: '0.35rem', lineHeight: 1.5 }}>{st.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div data-reveal className="relative overflow-hidden" style={{ order: idx % 2 === 0 ? 2 : 1, aspectRatio: '16 / 10', border: '1px solid rgba(17,17,17,0.1)' }}>
                <ServiceMedia kind={s.media} />
              </div>
            </div>
          </ScrollReveal>
        </section>
      ))}

      {/* منهجية العمل */}
      <section style={{ background: INK, padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div data-reveal style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto clamp(2.5rem, 5vw, 4rem)' }}>
              <span style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem' }}>{t('منهجية العمل', 'Our Methodology')}</span>
              <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', fontWeight: 500, color: '#ffffff', margin: 0 }}>{t('من العرض الفني إلى التسليم النهائي', 'From technical proposal to final handover')}</h2>
            </div>
            <div data-cascade className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5" style={{ gap: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
              {PROCESS.map((p) => (
                <div key={p.n} style={{ textAlign: 'center' }}>
                  <div className="mx-auto flex items-center justify-center" style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: `2px solid ${GOLD}`, fontFamily: FONT, fontWeight: 500, fontSize: '1.25rem', color: GOLD, marginBottom: '1.4rem' }}>{p.n}</div>
                  <h4 style={{ fontFamily: FONT, fontSize: '1rem', fontWeight: 500, color: '#ffffff', margin: '0 0 0.6rem' }}>{p.t}</h4>
                  <p style={{ fontFamily: FONT, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, margin: 0 }}>{p.d}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* آراء العملاء */}
      <section style={{ background: 'var(--color-surface)', borderTop: '1px solid rgba(17,17,17,0.08)', padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <span data-reveal style={{ fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.5rem' }}>{t('ماذا يقول عملاؤنا', 'What our clients say')}</span>
            <div data-cascade className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}>
              {TESTIMONIALS.map((tm) => (
                <div key={tm.who} style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW, padding: 'clamp(1.8rem, 2.5vw, 2.2rem)', textAlign: 'start' }}>
                  <p style={{ fontFamily: FONT, fontSize: '0.95rem', lineHeight: 1.85, color: BODY, margin: '0 0 1.4rem' }}>{t('«', '“')}{tm.quote}{t('»', '”')}</p>
                  <div style={{ borderTop: '1px solid rgba(17,17,17,0.1)', paddingTop: '1rem' }}>
                    <div style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: INK }}>{tm.who}</div>
                    <div style={{ fontFamily: FONT, fontSize: '0.8rem', color: MUTED, marginTop: '0.2rem' }}>{tm.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Cta1Section
        heading={t('أي خدمة من الثلاث تحتاجونها؟', 'Which of the three services do you need?')}
        body={t('فريقنا الهندسي جاهز لتقديم دراسة فنية مبدئية خلال 48 ساعة من التواصل — طرقاً كانت أم جسوراً أم تقاطعات.', 'Our engineering team is ready to provide a preliminary technical study within 48 hours — roads, bridges or interchanges.')}
        buttonLabel={t('طلب عرض فني', 'Request a technical proposal')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
