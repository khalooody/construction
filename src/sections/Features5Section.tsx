import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Features5Section — Dark scroll-pinned slider (3 slides)
 * ═══════════════════════════════════════════════════════════════════
 *  • عند الوصول للسكشن يُثبَّت (pin)، ومواصلة التمرير تُحرّك السلايدات.
 *  • صورة واحدة لكل سلايد تملأ إطارًا واحدًا ثابتًا (نفس الإطار دائمًا).
 *  • الانتقال = شرائح أفقية (venetian blinds) داخل الإطار فقط — لا تخرج عنه.
 *  • الصورة القديمة تتلاشى بعد ظهور شرائح الصورة الجديدة.
 *  • الخط العمودي على اليسار = مؤشّر يسافر للأسفل حسب تقدّم السلايدات.
 *  • العنوان والفقرة يظهران ببطء من البلور (blur) بعد ظهور الصورة.
 *  • الجوال / تقليل الحركة: السلايد الأول فقط بدون تثبيت.
 *
 * لإعادة الاستخدام لاحقًا: عدّل مصفوفة SLIDES فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const BG_COLOR = '#1b2420'
const FONT     = "'Instrument Sans', system-ui, sans-serif"

/** أطوال زمنية نسبية داخل الـ timeline (تتحكّم في توزيع التمرير) */
const SEG = 1     // مسافة "تصفح" كل سلايد (Parallax)
const TR  = 0.7   // مسافة الانتقال (شرائح الصورة) بين سلايدين

/** ارتفاع المؤشّر المضيء في الخط العمودي (٪ من المسار) */
const THUMB = 38

/** عدد الشرائح الأفقية في انتقال الصورة (venetian blinds) — مضاعَف لشرائح أدقّ */
const SLATS = 28
const BAND  = 100 / SLATS
/**
 * قناع شرائح أفقية يعتمد على متغيّر --open (0 → مخفي، 1 → ظاهر بالكامل).
 * يُطبَّق على الإطار الذي تملؤه الصورة، فتبقى الشرائح داخل الإطار فقط.
 */
const SLAT_MASK =
  `repeating-linear-gradient(to bottom, ` +
  `#000 0, #000 calc(var(--open) * ${BAND}%), ` +
  `rgba(0,0,0,0) calc(var(--open) * ${BAND}%), rgba(0,0,0,0) ${BAND}%)`

type Slide = {
  id:      string
  heading: string[]
  body:    string
  /** صورة واحدة تملأ الإطار — مُعاد استخدامها من سكشن آخر */
  image:   string
}

const SLIDES: Slide[] = [
  {
    id:      'dress-watch',
    heading: ['The Renaissance', 'Of The Dress', 'Watch'],
    body:    'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year',
    image:   '/news-dress-watch.png',   // من سكشن الأخبار
  },
  {
    id:      'master-craft',
    heading: ['A Legacy Of', 'Master', 'Craftsmanship'],
    body:    'From private ateliers to the finest movements — our curated selection celebrates horological artistry',
    image:   '/blog2-img-1.png',        // من سكشن المدوّنة
  },
  {
    id:      'precision',
    heading: ['Art', 'Inspired', 'Precision'],
    body:    'Every timepiece is a conversation between the maker and the moment, where artistry meets mechanical mastery',
    image:   '/event-geneva.png',       // من سكشن الفعاليات
  },
]

export function Features5Section() {
  const root = useRef<HTMLElement>(null)

  const textRefs  = useRef<(HTMLDivElement   | null)[]>(Array(SLIDES.length).fill(null))
  const slideRefs = useRef<(HTMLDivElement   | null)[]>(Array(SLIDES.length).fill(null))
  const imgRefs   = useRef<(HTMLImageElement | null)[]>(Array(SLIDES.length).fill(null))
  /** المؤشّر المضيء في الخط العمودي */
  const lineThumb = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const n = SLIDES.length

      const lines = (i: number) =>
        textRefs.current[i]?.querySelectorAll('h2 span, p') ?? []

      // قيمة فتح القناع لكل سلايد — نحرّكها عبر كائن وسيط ثم نكتبها كـ CSS var
      const open = SLIDES.map((_, i) => ({ v: i === 0 ? 1 : 0 }))
      const applyOpen = (i: number) =>
        slideRefs.current[i]?.style.setProperty('--open', String(open[i].v))

      const setBase = () => {
        slideRefs.current.forEach((s, i) => {
          if (!s) return
          gsap.set(s, { opacity: 1, zIndex: i })
          open[i].v = i === 0 ? 1 : 0
          applyOpen(i)
        })
        textRefs.current.forEach((tb, i) => {
          if (!tb) return
          gsap.set(tb, { opacity: 1, filter: 'blur(0px)' })
          gsap.set(lines(i), i === 0
            ? { opacity: 1, filter: 'blur(0px)', yPercent: 0 }
            : { opacity: 0, filter: 'blur(18px)', yPercent: 45 })
        })
        imgRefs.current.forEach(img => img && gsap.set(img, { yPercent: 0 }))
        gsap.set(lineThumb.current, { top: '0%' })
      }

      const mm = gsap.matchMedia()

      // ── سطح المكتب + حركة مفعّلة: pin + scrub ──
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        setBase()

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger:             el,
            start:               'top top',
            end:                 () => '+=' + window.innerHeight * n,
            pin:                 true,
            scrub:               1,
            invalidateOnRefresh: true,
          },
        })

        // المؤشّر المضيء يسافر للأسفل على طول التايملاين كاملًا
        const total = n * SEG + (n - 1) * TR
        tl.fromTo(
          lineThumb.current,
          { top: '0%' },
          { top: `${100 - THUMB}%`, ease: 'none', duration: total },
          0,
        )

        let t = 0
        for (let i = 0; i < n; i++) {
          // Parallax: الصورة تنزلق داخل إطارها كاشفةً جزءها السفلي
          tl.to(imgRefs.current[i], { yPercent: -16, ease: 'none', duration: SEG }, t)
          t += SEG

          if (i < n - 1) {
            // ── انتقال الصورة: شرائح أفقية تنفتح داخل الإطار ──
            tl.fromTo(
              open[i + 1],
              { v: 0 },
              { v: 1, duration: TR, ease: 'power2.inOut', onUpdate: () => applyOpen(i + 1) },
              t,
            )

            // الصورة القديمة تتلاشى — تبدأ بعد ظهور شرائح الصورة الجديدة
            tl.to(slideRefs.current[i], { opacity: 0, duration: TR * 0.7, ease: 'power2.in' }, t + TR * 0.5)

            // النص القديم: يتلاشى ويصبح ضبابيًا
            tl.to(textRefs.current[i], {
              opacity: 0, filter: 'blur(12px)', duration: TR * 0.6, ease: 'power2.in',
            }, t)

            // النص الجديد: يظهر ببطء من البلور سطرًا بعد سطر — بعد ظهور الصورة
            tl.to(textRefs.current[i + 1], { opacity: 1, filter: 'blur(0px)', duration: 0.01 }, t)
            tl.fromTo(
              lines(i + 1),
              { opacity: 0, filter: 'blur(18px)', yPercent: 45 },
              {
                opacity: 1, filter: 'blur(0px)', yPercent: 0,
                duration: SEG * 0.6, ease: 'power2.out', stagger: 0.1,
              },
              t + TR * 0.55,
            )
            t += TR
          }
        }

        return () => { /* mm.revert يتكفّل بالتنظيف */ }
      })

      // ── الجوال / تقليل الحركة: السلايد الأول فقط ──
      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        setBase()
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="features-5"
      ref={root}
      className="w-full overflow-hidden"
      style={{
        backgroundColor: BG_COLOR,
        color:           '#ffffff',
        minHeight:       '100vh',
        display:         'flex',
        alignItems:      'center',
        padding:         'clamp(3rem, 7vw, 7rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="grid grid-cols-1 lg:grid-cols-[42fr_58fr] items-center w-full"
        style={{ gap: 'clamp(2.5rem, 5vw, 5rem)' }}
      >

        {/* ── Left column: vertical loading line + stacked text ── */}
        <div className="flex items-start" style={{ gap: 'clamp(1rem, 1.6vw, 1.6rem)' }}>

          {/* Vertical line — faint track + traveling bright thumb */}
          <div
            aria-hidden
            className="relative"
            style={{
              flex:      '0 0 auto',
              width:     '1px',
              height:    'clamp(3.5rem, 9vw, 9rem)',
              marginTop: '0.5rem',
            }}
          >
            <span className="absolute inset-0" style={{ background: 'rgba(255,255,255,0.22)' }} />
            <span
              ref={lineThumb}
              className="absolute"
              style={{ left: 0, right: 0, top: '0%', height: `${THUMB}%`, background: 'var(--color-surface)' }}
            />
          </div>

          {/* Stacked heading + body — one block per slide, cross-faded */}
          <div
            className="relative flex-1"
            style={{ minHeight: 'clamp(13rem, 22vw, 20rem)' }}
          >
            {SLIDES.map((s, i) => (
              <div
                key={s.id}
                ref={(el) => { textRefs.current[i] = el }}
                className="absolute inset-0 flex flex-col"
              >
                <h2 style={{
                  fontFamily:    FONT,
                  fontSize:      'clamp(2.2rem, 4.4vw, 4rem)',
                  fontWeight:    500,
                  lineHeight:    1.12,
                  letterSpacing: '-0.01em',
                  color:         '#ffffff',
                  margin:        0,
                }}>
                  {s.heading.map((line, j) => (
                    <span key={j} style={{ display: 'block' }}>{line}</span>
                  ))}
                </h2>

                <p style={{
                  fontFamily: FONT,
                  fontSize:   'clamp(0.82rem, 1vw, 1rem)',
                  fontWeight: 400,
                  lineHeight: 1.7,
                  color:      'rgba(255,255,255,0.72)',
                  maxWidth:   '34ch',
                  margin:     'clamp(1.4rem, 2.5vw, 2rem) 0 0',
                }}>
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right column: one fixed frame, slides stacked inside it ── */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: '7 / 6' }}>
          {SLIDES.map((s, i) => (
            <div
              key={s.id}
              ref={(el) => { slideRefs.current[i] = el }}
              className="absolute inset-0 overflow-hidden"
              style={{
                zIndex:          i,
                WebkitMaskImage: SLAT_MASK,
                maskImage:       SLAT_MASK,
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                ['--open' as any]: i === 0 ? 1 : 0,
              }}
            >
              {/* Single image fills the frame — slats only ever fall on the image */}
              <img
                ref={(el) => { imgRefs.current[i] = el }}
                src={s.image}
                alt={s.heading.join(' ')}
                className="absolute left-0 top-0 w-full object-cover object-center"
                style={{ height: '120%', willChange: 'transform' }}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
