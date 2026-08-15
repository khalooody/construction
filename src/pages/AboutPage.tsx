import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { SiteNavbar } from '@/components/SiteNavbar'
import { ScrollReveal } from '@/components/ScrollReveal'
import { TeamMember1 } from '@/components/TeamMember1'
import { Cta1Section } from '@/sections/Cta1Section'
import { Footer3Section } from '@/sections/Footer3Section'
import { useNavigation } from '@/lib/navigation'
import { useT } from '@/lib/i18n'
import { FONT } from '@/lib/fonts'
import { CARD_SHADOW } from '@/lib/ui'

/**
 * AboutPage — «عن الشركة» / "About" (درع الوطن للمقاولات)
 * صفحة تعريفية كاملة ثنائية اللغة: رأس بارالاكس، القصة والخط الزمني، الرؤية
 * والرسالة والقيم، إحصائيات، الفريق القيادي، العملاء، الاستدامة.
 */

const INK    = '#1A1A1A'
const MUTED  = '#8a8a8a'
const BODY   = '#444444'
const GOLD   = '#f4c20d'
const YELLOW  = '#F4C20D'
/** رصاصي متوسط لإبراز كلمات داخل العناوين — يُميّزها دون مزاحمة أصفر العلامة. */
const HL     = 'var(--color-ink-soft)'
const HERO_BG = '/head6.webp'

function VmvIcon({ name }: { name: 'target' | 'bridge' | 'star' }) {
  const c = { width: 44, height: 44, viewBox: '0 0 48 48', fill: 'none', stroke: GOLD, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (name === 'target') return (<svg {...c}><circle cx="24" cy="24" r="16" /><circle cx="24" cy="24" r="6" fill={GOLD} stroke="none" /><path d="M24 4v8M24 36v8M4 24h8M36 24h8" /></svg>)
  if (name === 'bridge') return (<svg {...c}><path d="M8 40V20L24 8l16 12v20H28V28h-8v12H8Z" /></svg>)
  return (<svg {...c}><path d="M24 4l4.5 12H42l-10.5 7.5L36 36 24 28 12 36l4.5-12.5L6 16h13.5L24 4Z" /></svg>)
}

function SustainIcon({ name }: { name: 'recycle' | 'shield' | 'water' }) {
  const c = { width: 34, height: 34, viewBox: '0 0 36 36', fill: 'none', stroke: GOLD, strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (name === 'recycle') return (<svg {...c}><circle cx="18" cy="18" r="5" /><path d="M18 4v9M18 32v-9M6 18h7M23 18h7" /></svg>)
  if (name === 'shield')  return (<svg {...c}><path d="M18 3 6 9v9c0 9 5 13.5 12 15 7-1.5 12-6 12-15V9L18 3Z" /></svg>)
  return (<svg {...c}><path d="M18 4s10 11 10 18a10 10 0 0 1-20 0c0-7 10-18 10-18Z" /></svg>)
}

function ClientLogo({ name }: { name: string }) {
  const c = { width: 32, height: 32, viewBox: '0 0 48 48', fill: 'none', stroke: INK, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (name === 'building') return (<svg {...c}><path d="M8 40V18l16-9 16 9v22" /><rect x="18" y="28" width="12" height="12" stroke={INK} /></svg>)
  if (name === 'gear')     return (<svg {...c}><circle cx="24" cy="24" r="13" /><path d="M24 8v5M24 35v5M8 24h5M35 24h5" /><circle cx="24" cy="24" r="4" fill={INK} stroke="none" /></svg>)
  if (name === 'peak')     return (<svg {...c}><path d="M8 40 16 20l8 12 8-12 8 20" /></svg>)
  return (<svg {...c}><rect x="10" y="16" width="28" height="20" rx="2" /><path d="M10 23h28M19 16v20M29 16v20" /></svg>)
}

export function AboutPage() {
  const { navigate } = useNavigation()
  const t = useT()
  const root      = useRef<HTMLDivElement>(null)
  const heroRef   = useRef<HTMLElement>(null)
  const heroBgRef = useRef<HTMLImageElement>(null)

  const TIMELINE = [
    { year: '2010', tag: t('التأسيس', 'Founding'), title: t('البداية في الرياض بفريق من 12 مهندساً', 'Starting in Riyadh with a team of 12 engineers'), text: t('تأسست الشركة بقرار واضح: التخصص في إنشاء الطرق السريعة والجسور الخرسانية فقط. أول مشروع كان طريقاً إقليمياً شمال الرياض بقيمة 8 ملايين ريال.', 'The company was founded on a clear decision: to specialise in highways and concrete bridges only. The first project was a regional road north of Riyadh worth SAR 8 million.') },
    { year: '2014', tag: t('أول جسر ضخم', 'First major bridge'), title: t('جسر طريق الأمير محمد بن سلمان – 35M ريال', 'Prince Mohammed bin Salman Road Bridge — SAR 35M'), text: t('أول مشروع جسر خرساني ضخم للشركة. أثبت الفريق قدرته على الجسور متعددة المسارات في الوقت المحدد – وكان بوابة الدخول لمشاريع أكبر مع وزارة النقل.', 'The company’s first major concrete bridge. The team proved its ability on multi-lane bridges on time — and it became the gateway to larger projects with the Ministry of Transport.') },
    { year: '2017', tag: t('شهادة ISO + توسّع', 'ISO + expansion'), title: t('الحصول على ISO 9001 وتوسيع الطاقة التشغيلية', 'Earning ISO 9001 and expanding operational capacity'), text: t('استثمار في منظومة الجودة وشراء أسطول معدات إضافي – مكّن الشركة من تنفيذ مشروعين متزامنين، ولأول مرة يتجاوز معدل الدوران السنوي 80 مليون ريال.', 'Investing in the quality system and buying an additional equipment fleet — enabling two simultaneous projects, and annual turnover exceeding SAR 80 million for the first time.') },
    { year: '2021', tag: t('دخول مشاريع رؤية 2030', 'Entering Vision 2030'), title: t('أول مشروع ضمن مشاريع رؤية 2030 – NEOM', 'First Vision 2030 project — NEOM'), text: t('تأهيلنا للعمل ضمن البنية التحتية لمشروع NEOM – أكبر قفزة في تاريخ الشركة من حيث الحجم والمكانة. تسليم المرحلة الأولى قبل الموعد بأربعة أسابيع.', 'Qualifying to work within NEOM’s infrastructure — the biggest leap in the company’s history in scale and stature. Phase one was delivered four weeks early.') },
    { year: '2024', tag: t('أحدث إنجازاتنا', 'Our latest milestone'), title: t('طريق الملك فهد الدائري – 95M ريال', 'King Fahd Ring Road — SAR 95M'), text: t('المشروع المرجعي الأحدث والأضخم: 38 كيلومتراً وجسراً علوياً لوزارة النقل. تسليم قبل الموعد بثلاثة أسابيع. والشركة اليوم تحضّر لمشاريع تتجاوز 200 مليون ريال.', 'Our newest and largest reference project: 38 km and an overpass for the Ministry of Transport. Delivered three weeks early. Today the company is preparing for projects exceeding SAR 200 million.') },
  ]

  const VMV = [
    { icon: 'target' as const, label: t('رؤيتنا', 'Our Vision'), title: t('أن نكون المقاول الأول المتخصص في الطرق والجسور بالمملكة', 'To be the leading specialist road & bridge contractor in the Kingdom'), text: t('ليس الأكبر – بل الأكثر تخصصاً وثقة. شركة يعرفها سوق البنية التحتية السعودي بالاسم عندما يُذكر تخصص الطرق والجسور.', 'Not the biggest — but the most specialised and trusted. A company the Saudi infrastructure market knows by name when roads and bridges are mentioned.') },
    { icon: 'bridge' as const, label: t('رسالتنا', 'Our Mission'), title: t('تنفيذ مشاريع الطرق والجسور بمعايير تفوق المتطلبات وفي الوقت المحدد', 'Delivering road & bridge projects to standards exceeding requirements, on time'), text: t('كل مشروع منجز هو شهادة موثقة تؤهلنا لملف PQ التالي. رسالتنا ليست فقط الإنجاز – بل الإنجاز الذي يبني السمعة.', 'Every delivered project is a documented credential qualifying us for the next PQ file. Our mission isn’t just delivery — it’s the delivery that builds reputation.') },
    { icon: 'star' as const, label: t('قيمنا', 'Our Values'), title: t('التخصص – الالتزام – الشفافية – السلامة أولاً', 'Specialization — Commitment — Transparency — Safety First'), text: t('أربع قيم غير قابلة للتفاوض تحكم كل قرار: من تبنّي المشروع إلى اختيار المعدات إلى آخر يوم في موقع التنفيذ.', 'Four non-negotiable values govern every decision: from taking on the project, to choosing equipment, to the last day on site.') },
  ]

  const STATS = [
    { n: '95%',  l: t('معدل التسليم في الوقت المحدد', 'on-time delivery rate') },
    { n: '0.8',  l: t('LTIFR – أقل من نصف المعدل العالمي', 'LTIFR — below half the global rate') },
    { n: '+280', l: t('موظف فعّال ومتخصص', 'active specialist employees') },
    { n: '18',   l: t('عاماً متوسط خبرة المهندسين القياديين', 'years avg. experience of senior engineers') },
    { n: '+650', l: t('مليون ريال إجمالي الأعمال المنجزة', 'million SAR total work delivered') },
    { n: '2010', l: t('تأسيس الشركة في الرياض', 'company founded in Riyadh') },
  ]

  const TEAM = [
    { photo: '/team5.webp', name: t('م. خالد العتيبي', 'Eng. Khalid Al-Otaibi'),  role: t('مدير العمليات', 'Operations Director'),          cert: 'PMP Certified' },
    { photo: '/team1.webp', name: t('م. فيصل الدوسري', 'Eng. Faisal Al-Dosari'),  role: t('مدير الجودة والسلامة', 'Quality & Safety Manager'),   cert: 'NEBOSH + CQE' },
    { photo: '/team4.webp', name: t('م. سعد القحطاني', 'Eng. Saad Al-Qahtani'),  role: t('مدير المشاريع الكبرى', 'Major Projects Director'),   cert: 'Structural PE' },
    { photo: '/team6.webp', name: t('أ. نورة العسيري', 'Ms. Noura Al-Asiri'),  role: t('المدير المالي', 'Chief Financial Officer'),          cert: 'CPA Certified' },
  ]

  const CLIENTS = [
    { logo: 'building', name: t('وزارة النقل والخدمات اللوجستية', 'Ministry of Transport & Logistics'), type: t('جهة حكومية – عميل رئيسي', 'Government — key client'),  proj: t('4 مشاريع طرق سريعة – 2016 إلى 2024', '4 highway projects — 2016 to 2024') },
    { logo: 'gear',     name: t('هيئة الطرق والنقل', 'Roads General Authority'),              type: t('جهة حكومية – هيئة الطرق', 'Government — roads authority'),  proj: t('3 مشاريع تقاطعات وجسور – 2018 إلى 2023', '3 interchange & bridge projects — 2018 to 2023') },
    { logo: 'peak',     name: t('مشروع NEOM', 'NEOM'),                    type: t('رؤية 2030 – مشروع عملاق', 'Vision 2030 — giga-project'),  proj: t('بنية تحتية للطرق الداخلية – 2021 إلى 2023', 'Internal road infrastructure — 2021 to 2023') },
    { logo: 'grid',     name: t('أمانة منطقة الرياض', 'Riyadh Municipality'),            type: t('جهة حكومية – أمانة', 'Government — municipality'),       proj: t('5 مشاريع تبادلات مرورية – 2014 إلى 2022', '5 interchange projects — 2014 to 2022') },
  ]

  const SUSTAIN = [
    { icon: 'recycle' as const, title: t('إعادة تدوير الأسفلت', 'Asphalt recycling'),        text: t('إعادة استخدام طبقات الأسفلت القديمة في مشاريع الترميم بنسبة تصل إلى 30%.', 'Reusing old asphalt layers in rehabilitation projects, up to 30%.') },
    { icon: 'shield'  as const, title: t('معدات منخفضة الانبعاثات', 'Low-emission equipment'),    text: t('أسطول حديث (متوسط عمر 5 سنوات) ملتزم بمعايير الانبعاثات الأوروبية Stage IV.', 'A modern fleet (avg. 5 years old) compliant with European Stage IV emission standards.') },
    { icon: 'water'   as const, title: t('إدارة مياه وموارد الموقع', 'Site water & resource management'),   text: t('أنظمة تصريف وإعادة استخدام مياه الموقع في مشاريع الطرق الصحراوية الكبرى.', 'Drainage and site-water reuse systems on major desert road projects.') },
  ]

  // ── دخول الرأس (فوري) + بارالاكس وتتبّع خفيف للماوس ──
  useGSAP(() => {
    const heroEl = heroRef.current
    const bg     = heroBgRef.current
    const el     = root.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(el)

    if (!reduced) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(q('[data-ab-crumb]'), { opacity: 0, y: 14, filter: 'blur(8px)',  duration: 0.6 }, 0.15)
        .from(q('[data-ab-word]'),  { opacity: 0, y: 24, filter: 'blur(12px)', duration: 0.7, stagger: 0.08 }, 0.25)
    }

    if (heroEl && bg && !reduced) {
      // نقطة أصل علوية ⇒ التكبير ينمو للأسفل وحده، فيبقى أعلى الشريط (الوجوه
      // واللوحات) ملاصقاً لأعلى الإطار بلا قصّ، ثم يصعد مع التمرير.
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
          xTo(nx * 18); yTo(ny * 12)
        }
        heroEl.addEventListener('mousemove', onMove)
        return () => heroEl.removeEventListener('mousemove', onMove)
      }
    }

  }, { scope: root })

  // ── عداد الإحصائيات (يُشغَّل مرة واحدة عند الدخول) ──
  useGSAP(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const counterEls = el.querySelectorAll<HTMLElement>('[data-ab-counter]')
    counterEls.forEach((node) => {
      const raw    = node.getAttribute('data-ab-counter') || ''
      const prefix = raw.startsWith('+') ? '+' : ''
      const suffix = raw.endsWith('%') ? '%' : ''
      const numStr = raw.replace(/[^0-9.]/g, '')
      const target = parseFloat(numStr)
      if (isNaN(target)) return
      const isFloat = numStr.includes('.')
      const counter = { val: 0 }
      gsap.to(counter, {
        val: target, duration: 2.4, ease: 'power2.out',
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        onUpdate() {
          node.textContent = prefix + (isFloat ? counter.val.toFixed(1) : Math.round(counter.val)) + suffix
        },
      })
    })
  }, { scope: root })

  const eyebrow = (text: string) => (
    <span data-reveal style={{ fontFamily: FONT, fontSize: 'clamp(0.75rem, 0.88vw, 0.88rem)', fontWeight: 500, letterSpacing: '0.03em', color: INK, background: GOLD, display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.2rem', borderRadius: 0 }}>
      {text}
    </span>
  )

  const sectionTitle = (text: string, hl?: string): React.ReactNode => (
    <h2 data-reveal style={{ fontFamily: FONT, fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)', fontWeight: 500, lineHeight: 1.25, color: INK, margin: 0 }}>
      {hl
        ? text.split(hl).flatMap((part, i, arr) => i < arr.length - 1
            ? [part, <span key={i} style={{ color: HL }}>{hl}</span>]
            : [part])
        : text}
    </h2>
  )

  return (
    <div ref={root} className="min-h-screen bg-[var(--color-surface)]">
      <SiteNavbar activeHref="#about" onLogoClick={() => navigate('home')} footerSectionId="footer-3" alwaysDark />

      {/* ════ الرأس ════ */}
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
        <div className="pointer-events-none absolute inset-0" aria-hidden style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.6) 100%)' }} />

        <div className="absolute z-10" style={{ right: 'clamp(1.5rem, 6vw, 200px)', left: 'clamp(1.5rem, 6vw, 200px)', bottom: 'clamp(2.5rem, 8vh, 5rem)', textAlign: 'start' }}>
          <div data-ab-crumb style={{ marginBottom: '0.9rem' }}>
            <button type="button" onClick={() => navigate('home')} style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              onMouseEnter={(e) => { e.currentTarget.style.color = YELLOW }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#ffffff' }}>
              {t('الرئيسية', 'Home')}
            </button>
            <span style={{ fontFamily: FONT, fontSize: '0.95rem', color: '#ffffff', margin: '0 0.5rem' }}>{t('←', '›')}</span>
            <span style={{ fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#ffffff' }}>{t('عن الشركة', 'About')}</span>
          </div>
          <h1 className="text-white" style={{ fontFamily: FONT, fontSize: 'clamp(2.4rem, 5.5vw, 4rem)', fontWeight: 500, lineHeight: 1.1, margin: 0 }}>
            {t('خمسة عشر عاماً', 'Fifteen years').split(' ').map((w, i) => (
              <span key={`a${i}`} data-ab-word className="inline-block" style={{ marginInlineEnd: '0.25em', willChange: 'opacity, filter, transform' }}>{w}</span>
            ))}
            {t('نبني ما يدوم', 'building what lasts').split(' ').map((w, i) => (
              <span key={`b${i}`} data-ab-word className="inline-block" style={{ marginInlineEnd: '0.25em', color: '#ffffff', fontWeight: 300, willChange: 'opacity, filter, transform' }}>{w}</span>
            ))}
          </h1>
        </div>
      </section>

      {/* ════ القصة + الخط الزمني ════ */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.4fr]" style={{ maxWidth: '1400px', gap: 'clamp(3rem, 6vw, 6rem)' }}>
          <ScrollReveal scrub className="self-start lg:self-stretch">
            <div style={{ position: 'sticky', top: '120px', textAlign: 'start' }}>
              {eyebrow(t('قصتنا', 'Our Story'))}
              {sectionTitle(t('من ورشة صغيرة في الرياض إلى 420 كيلومتراً من الطرق السعودية', 'From a small workshop in Riyadh to 420 km of Saudi roads'), t('420 كيلومتراً', '420 km'))}
              <p data-reveal style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)', lineHeight: 2, color: BODY, margin: 'clamp(1.6rem, 2.5vw, 2rem) 0 0' }}>
                {t('لم نبدأ شركة مقاولات عامة تقبل كل شيء. بدأنا بقرار استراتيجي مختلف: التخصص في الطرق والجسور حصراً – وبناء الكفاءة والسمعة في هذا المجال الواحد حتى صرنا المرجع فيه.', 'We didn’t start as a general contractor that takes on everything. We started with a different strategic decision: to specialise in roads and bridges exclusively — building competence and reputation in this single field until we became the reference in it.')}
              </p>
              <p data-reveal style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)', lineHeight: 2, color: BODY, margin: '1.2rem 0 0' }}>
                {t('هذا الاختيار كان أصعب في البداية، لكنه ما جعلنا المقاول المفضّل لدى وزارة النقل ومشاريع رؤية 2030.', 'That choice was harder at first, but it is what made us the preferred contractor for the Ministry of Transport and Vision 2030 projects.')}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal scrub>
            <div className="flex flex-col">
              {TIMELINE.map((tl, i) => (
                <div
                  key={tl.year}
                  data-reveal
                  className="grid grid-cols-[72px_1fr] md:grid-cols-[110px_1fr]"
                  style={{ gap: 'clamp(1.2rem, 2.5vw, 2rem)', padding: i === 0 ? '0 0 2.4rem' : '2.4rem 0', borderBottom: i < TIMELINE.length - 1 ? '1px solid rgba(17,17,17,0.1)' : 'none', textAlign: 'start' }}
                >
                  <div style={{ fontFamily: FONT, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 500, color: MUTED, lineHeight: 1, letterSpacing: '-0.01em' }}>{tl.year}</div>
                  <div>
                    <span style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 500, color: GOLD, letterSpacing: '0.02em', display: 'inline-block', marginBottom: '0.5rem', background: INK, padding: '0.22rem 0.65rem', borderRadius: 0 }}>{tl.tag}</span>
                    <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.1rem, 1.5vw, 1.35rem)', fontWeight: 500, color: INK, margin: '0 0 0.6rem', lineHeight: 1.4 }}>{tl.title}</h3>
                    <p style={{ fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.05vw, 1rem)', lineHeight: 1.85, color: BODY, margin: 0 }}>{tl.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════ الرؤية والرسالة والقيم ════ */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div style={{ textAlign: 'start', marginBottom: 'clamp(2.5rem, 5vw, 4rem)', maxWidth: '640px' }}>
              {eyebrow(t('هويتنا المؤسسية', 'Our Corporate Identity'))}
              {sectionTitle(t('رؤيتنا ورسالتنا وقيمنا', 'Our Vision, Mission & Values'))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 'clamp(1.2rem, 2.5vw, 2rem)' }}>
              {VMV.map((v) => (
                <div key={v.label} data-reveal style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW, padding: 'clamp(2rem, 3vw, 2.8rem)', textAlign: 'start' }}>
                  <div style={{ marginBottom: '1.6rem' }}><VmvIcon name={v.icon} /></div>
                  <span style={{ fontFamily: FONT, fontSize: '0.92rem', fontWeight: 500, color: GOLD, letterSpacing: '0.04em', display: 'inline-block', marginBottom: '0.8rem', background: INK, padding: '0.22rem 0.65rem', borderRadius: 0 }}>{v.label}</span>
                  <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.15rem, 1.5vw, 1.35rem)', fontWeight: 500, color: INK, lineHeight: 1.4, margin: '0 0 0.9rem' }}>{v.title}</h3>
                  <p style={{ fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.05vw, 1rem)', lineHeight: 1.85, color: BODY, margin: 0 }}>{v.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════ شريط الإحصائيات ════ */}
      <section style={{ background: YELLOW, padding: '0' }}>
        <ScrollReveal scrub>
          <div className="mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6" style={{ maxWidth: '1500px' }}>
            {STATS.map((s, i) => (
              <div key={i} data-reveal style={{ padding: 'clamp(2rem, 3.5vw, 3rem) clamp(1.2rem, 2vw, 1.8rem)', borderInlineStart: i % 6 === 0 ? 'none' : '1px solid rgba(27,27,28,0.12)', textAlign: 'start' }}>
                <div data-ab-counter={s.n} style={{ fontFamily: FONT, fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 500, color: INK, lineHeight: 1, letterSpacing: '-0.01em' }}>0</div>
                <div style={{ fontFamily: FONT, fontSize: 'clamp(0.78rem, 0.95vw, 0.9rem)', fontWeight: 500, color: 'rgba(27,27,28,0.7)', marginTop: '0.7rem', lineHeight: 1.5 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ════ الفريق القيادي ════ */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between" style={{ gap: '1.5rem', marginBottom: 'clamp(2.5rem, 5vw, 4rem)', textAlign: 'start' }}>
              <div style={{ maxWidth: '620px' }}>
                {eyebrow(t('الفريق القيادي', 'Leadership Team'))}
                {sectionTitle(t('أشخاص حقيقيون بخبرة حقيقية', 'Real people with real experience'))}
              </div>
              <p data-reveal style={{ fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.05vw, 1rem)', lineHeight: 1.8, color: MUTED, maxWidth: '360px', margin: 0 }}>
                {t('لجنة التقييم لا تثق بالشركة وحدها – بل تثق بالفريق الذي سيُنفّذ على الموقع فعلياً.', 'The evaluation committee doesn’t trust the company alone — it trusts the team that will actually execute on site.')}
              </p>
            </div>
          </ScrollReveal>

          {/* المؤسس */}
          <ScrollReveal scrub>
            <div data-reveal className="grid grid-cols-1 lg:grid-cols-[360px_1fr]" style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW, marginBottom: 'clamp(1.5rem, 3vw, 2rem)', overflow: 'hidden' }}>
              <div className="ri-frame relative overflow-hidden" style={{ minHeight: '480px', ['--ri-zoom' as string]: '1.05' }}>
                <div className="ri-zoom-layer h-full">
                  <img src="/team2.webp" alt={t('م. عبدالرحيم الغامدي', 'Eng. Abdulrahim Al-Ghamdi')} loading="lazy" decoding="async" className="h-full w-full object-cover object-center" />
                </div>
              </div>
              <div className="flex flex-col justify-center" style={{ padding: 'clamp(2.2rem, 4vw, 3.2rem)', textAlign: 'start' }}>
                <div style={{ textAlign: 'start', marginBottom: '0.7rem' }}>
                  <span style={{ fontFamily: FONT, fontSize: '0.8rem', fontWeight: 500, color: GOLD, letterSpacing: '0.04em', background: INK, display: 'inline-block', padding: '0.22rem 0.65rem', borderRadius: 0 }}>{t('المدير التنفيذي والمؤسس', 'CEO & Founder')}</span>
                </div>
                <h3 style={{ fontFamily: FONT, fontSize: 'clamp(1.5rem, 2.4vw, 2rem)', fontWeight: 500, color: INK, margin: '0 0 1.4rem' }}>{t('م. عبدالرحيم الغامدي', 'Eng. Abdulrahim Al-Ghamdi')}</h3>
                <p style={{ fontFamily: FONT, fontSize: 'clamp(0.98rem, 1.2vw, 1.1rem)', lineHeight: 1.9, color: BODY, fontStyle: 'italic', borderInlineStart: `3px solid ${GOLD}`, paddingInlineStart: '1.2rem', margin: 0 }}>
                  {t('«قررنا منذ اليوم الأول ألا نكون شركة مقاولات عامة. الخبرة الحقيقية تُبنى في مجال واحد وتعمّقه، لا في عشرين مجالاً سطحياً. هذا القرار هو ما يجعل كل مشروع منجز أفضل من سابقه.»', '“We decided from day one not to be a general contractor. Real experience is built by going deep in one field, not across twenty shallow ones. That decision is what makes every delivered project better than the last.”')}
                </p>
                <div className="flex flex-wrap" style={{ gap: 'clamp(1.5rem, 3vw, 2.5rem)', marginTop: 'clamp(1.6rem, 3vw, 2rem)', paddingTop: '1.5rem', borderTop: '1px solid rgba(17,17,17,0.1)' }}>
                  {[
                    { n: '+25', l: t('سنة خبرة في قطاع الطرق', 'years in the roads sector') },
                    { n: 'PMP', l: t('شهادة إدارة مشاريع معتمدة', 'certified project management') },
                    { n: '+1.2B', l: t('ريال قيمة مشاريع أشرف عليها', 'SAR value of projects overseen') },
                  ].map((m) => (
                    <div key={m.l}>
                      <div style={{ fontFamily: FONT, fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', fontWeight: 500, color: INK }}>{m.n}</div>
                      <div style={{ fontFamily: FONT, fontSize: '0.78rem', color: MUTED, marginTop: '0.2rem' }}>{m.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* شبكة الفريق */}
          <ScrollReveal scrub>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 'clamp(1.2rem, 2.5vw, 2rem)' }}>
              {TEAM.map((m) => (
                <TeamMember1 key={m.name} photo={m.photo} name={m.name} role={m.role} cert={m.cert} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════ العملاء ════ */}
      <section style={{ background: 'var(--color-surface)', padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto" style={{ maxWidth: '1400px' }}>
          <ScrollReveal scrub>
            <div style={{ textAlign: 'start', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
              {eyebrow(t('عملاؤنا', 'Our Clients'))}
              {sectionTitle(t('جهات منحتنا ثقتها لمشاريعنا', 'Entities that trusted us with their projects'))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}>
              {CLIENTS.map((c) => (
                <div key={c.name} data-reveal style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.1)', boxShadow: CARD_SHADOW, padding: 'clamp(1.8rem, 2.5vw, 2.2rem)', textAlign: 'start', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <ClientLogo name={c.logo} />
                  <div style={{ fontFamily: FONT, fontSize: 'clamp(1rem, 1.2vw, 1.1rem)', fontWeight: 500, color: INK, lineHeight: 1.5 }}>{c.name}</div>
                  <div style={{ fontFamily: FONT, fontSize: '0.78rem', color: GOLD, fontWeight: 500, letterSpacing: '0.02em', background: INK, display: 'inline-block', padding: '0.22rem 0.65rem', borderRadius: 0, alignSelf: 'flex-start' }}>{c.type}</div>
                  <div style={{ fontFamily: FONT, fontSize: '0.85rem', color: '#4a4a4a', borderTop: '1px solid rgba(17,17,17,0.08)', paddingTop: '0.9rem', marginTop: 'auto', lineHeight: 1.6 }}>{c.proj}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ════ الاستدامة ════ */}
      <section style={{ background: 'var(--color-surface)', borderTop: '1px solid rgba(17,17,17,0.08)', padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 6vw, 120px)' }}>
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]" style={{ maxWidth: '1400px', gap: 'clamp(3rem, 5vw, 5rem)', alignItems: 'center' }}>
          <ScrollReveal scrub>
            <div style={{ textAlign: 'start' }}>
              {eyebrow(t('الاستدامة', 'Sustainability'))}
              {sectionTitle(t('التزام بيئي يخدم مشاريع رؤية 2030', 'Environmental commitment serving Vision 2030 projects'))}
              <p data-reveal style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)', lineHeight: 1.95, color: BODY, margin: 'clamp(1.4rem, 2.5vw, 1.8rem) 0 0' }}>
                {t('لسنا شركة استدامة شاملة – نحن متخصصون في الطرق والجسور بممارسات بيئية محددة تخدم تخصصنا تحديداً، وتتوافق مع متطلبات مشاريع رؤية 2030 التي نعمل معها.', 'We’re not a broad sustainability company — we’re road and bridge specialists with specific environmental practices that serve our specialty, aligned with the requirements of the Vision 2030 projects we work on.')}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal scrub>
            <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: 'clamp(1rem, 2vw, 1.2rem)' }}>
              {SUSTAIN.map((s) => (
                <div key={s.title} data-reveal style={{ background: 'var(--color-surface)', border: '1px solid rgba(17,17,17,0.08)', boxShadow: CARD_SHADOW, padding: 'clamp(1.6rem, 2.2vw, 2rem)', textAlign: 'start' }}>
                  <div style={{ marginBottom: '1.2rem' }}><SustainIcon name={s.icon} /></div>
                  <h4 style={{ fontFamily: FONT, fontSize: 'clamp(0.98rem, 1.2vw, 1.1rem)', fontWeight: 500, color: INK, margin: '0 0 0.6rem' }}>{s.title}</h4>
                  <p style={{ fontFamily: FONT, fontSize: '0.85rem', lineHeight: 1.7, color: MUTED, margin: 0 }}>{s.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Cta1Section
        heading={t('جاهزون لمشروعكم القادم', 'Ready for your next project')}
        body={t('سواء كنتم جهة حكومية تُعدّ مناقصة طرق أو جسور، أو مشروع رؤية 2030 يحتاج بنية تحتية – فريقنا الهندسي جاهز لتقديم العرض الفني الكامل.', 'Whether you are a government entity preparing a road or bridge tender, or a Vision 2030 project needing infrastructure — our engineering team is ready to deliver the full technical proposal.')}
        buttonLabel={t('طلب عرض فني', 'Request a technical proposal')}
        buttonHref="#contact"
      />
      <Footer3Section />
    </div>
  )
}
