import { Fragment, useRef, useState, useEffect } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FONT } from '@/lib/fonts'
import { useT } from '@/lib/i18n'

/**
 * Service2Section — "تخصصنا هو ميزتنا التنافسية"
 * ─────────────────────────────────────────────────────────────────────
 * قائمة خدمات داكنة:
 *  • عنوان وسط بلونين (أبيض + أصفر) + سطر وصفي.
 *  • صفوف (الطرق / الجسور / التقاطعات): رقم + وصف + عنوان كبير.
 *  • عند المرور → تظهر صورة خلفية خلف الصف + يتبع الماوس بانزياح بسيط.
 *
 * قابل لإعادة الاستخدام: عدّل HEADING / SUBLINE / ROWS فقط.
 * ─────────────────────────────────────────────────────────────────────
 */

const BG     = '#0d0d0d'
const WHITE  = '#ffffff'
const YELLOW = '#F4C20D'
const BODY   = '#cfcfcf'
const LINE   = 'rgba(255,255,255,0.14)'

/** pos: موضع اقتصاص الصورة (object-position) — يضبط الجزء الظاهر من الصورة داخل الصف. */
type Row = { title: string; body: string; img: string; pos?: string }

/** يقسم النص لكلمات قابلة للأنيميشن (نمط FaqSection). */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span data-s2-word className="inline-block" style={{ willChange: 'opacity, filter, transform', transition: 'color 0.35s ease' }}>
            {word}
          </span>
          {' '}
        </Fragment>
      ))}
    </>
  )
}

export function Service2Section() {
  const t = useT()
  const HEADING = { lead: t('تخصصنا هو', 'Our specialization is'), accent: t(' ميزتنا التنافسية', ' our competitive edge') }
  const SUBLINE = t('لا ننفذ كل شيء. نتعمّق في ثلاثة مجالات ونُتقنها بمعايير عالمية', 'We don’t do everything. We go deep in three areas and master them to world-class standards')
  const ROWS: Row[] = [
    { title: t('الطرق السريعة والإقليمية', 'Highways & Regional Roads'), body: t('أعمال حفر وردم، طبقات أساس، رصف أسفلتي، وأنظمة صرف وفق المعايير السعودية SASO ومواصفات هيئة الطرق.', 'Earthworks, base courses, asphalt paving and drainage systems to Saudi SASO standards and Roads Authority specifications.'), img: '/building-road.webp', pos: '50% 62%' },
    { title: t('الجسور الخرسانية والعلوية', 'Concrete & Elevated Bridges'), body: t('تصميم وتنفيذ جسور مسبقة الإجهاد والخرسانة المسلحة للتقاطعات والممرات المائية بأعلى معايير المتانة.', 'Designing and building pre-stressed and reinforced concrete bridges for junctions and waterways to the highest durability standards.'), img: '/building-bridge.webp', pos: '50% 72%' },
    { title: t('التقاطعات والتبادلات المرورية', 'Interchanges & Traffic Junctions'), body: t('تنفيذ التبادلات المرورية المعقدة والجسور متعددة المسارات في المدن الكبرى لتسهيل انسياب الحركة.', 'Building complex interchanges and multi-lane bridges in major cities to ease traffic flow.'), img: '/4-crosses.webp' },
  ]
  const root      = useRef<HTMLElement>(null)
  const rowRefs   = useRef<HTMLDivElement[]>([])
  const bgInners  = useRef<HTMLDivElement[]>([])
  const targets   = useRef(ROWS.map(() => ({ x: 0, y: 0 })))
  const [hovered, setHovered] = useState<number | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const n = targets.current.length
    const current = Array.from({ length: n }, () => ({ x: 0, y: 0 }))
    let raf = 0
    const tick = () => {
      for (let i = 0; i < n; i++) {
        const t = targets.current[i]
        const c = current[i]
        c.x += (t.x - c.x) * 0.06
        c.y += (t.y - c.y) * 0.06
        const inner = bgInners.current[i]
        if (inner) gsap.set(inner, { x: c.x * 26, y: c.y * 16 })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onRowMove = (i: number) => (e: React.MouseEvent<HTMLDivElement>) => {
    const r = rowRefs.current[i]?.getBoundingClientRect()
    if (!r) return
    targets.current[i] = {
      x: ((e.clientX - r.left) / r.width  - 0.5) * 2,
      y: ((e.clientY - r.top)  / r.height - 0.5) * 2,
    }
  }
  const onRowLeave = (i: number) => () => {
    targets.current[i] = { x: 0, y: 0 }
    setHovered((h) => (h === i ? null : h))
  }

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const words = q('[data-s2-word]')
      const lines = q('[data-s2-line]')
      const nums  = q('[data-s2-num]')

      gsap.set(words, { opacity: 0, x: 20, filter: 'blur(10px)' })
      gsap.set(lines, { opacity: 0, scaleX: 0, transformOrigin: 'right center' })
      gsap.set(nums,  { opacity: 0, y: 6 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(words, { opacity: 1, x: 0, filter: 'blur(0px)' })
        gsap.set(lines, { opacity: 1, scaleX: 1 })
        gsap.set(nums,  { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 40%', scrub: 1 },
      })

      tl.to(lines, { opacity: 1, scaleX: 1, duration: 1.1, ease: 'power2.out', stagger: 0.12 })
      tl.to(nums,  { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.12 }, '-=0.9')
      tl.to(words, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out', stagger: 0.02 }, '-=0.7')

    },
    { scope: root },
  )

  return (
    <section
      id="service-2"
      ref={root}
      className="flex w-full flex-col"
      style={{ backgroundColor: BG, color: WHITE, overflow: 'hidden', minHeight: '100svh' }}
    >
      {/* ── العنوان (وسط) ── */}
      <div
        className="mx-auto flex flex-col items-center text-center"
        style={{
          padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 5vw, 5rem) clamp(2.5rem, 5vw, 5rem)',
          maxWidth: '900px',
        }}
      >
        <h2
          style={{
            fontFamily: FONT, fontSize: 'clamp(1.9rem, 4vw, 3.4rem)', fontWeight: 500,
            lineHeight: 1.25, margin: 0,
          }}
        >
          <span style={{ color: WHITE }}><Words text={HEADING.lead} /></span>
          <span style={{ color: YELLOW }}><Words text={HEADING.accent} /></span>
        </h2>

        <p
          style={{
            fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.1vw, 1.1rem)', fontWeight: 400,
            color: BODY, lineHeight: 1.8, margin: '1.4rem 0 0', maxWidth: '46ch',
          }}
        >
          <Words text={SUBLINE} />
        </p>
      </div>

      {/* ── الصفوف ── */}
      <div className="flex flex-1 flex-col">
        {ROWS.map((row, i) => {
          const isOn = hovered === i
          return (
            <div key={i} className="flex flex-1 flex-col">
              <span data-s2-line style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'right center' }} />

              <div
                ref={(el) => { if (el) rowRefs.current[i] = el }}
                className="ri-frame relative w-full flex-1 overflow-hidden"
                onMouseEnter={() => setHovered(i)}
                onMouseMove={onRowMove(i)}
                onMouseLeave={onRowLeave(i)}
                style={{ minHeight: 'clamp(150px, 18vw, 230px)' }}
              >
                {/* صورة الخلفية (تظهر عند المرور) */}
                <div
                  className="absolute inset-0"
                  aria-hidden
                  style={{ opacity: isOn ? 1 : 0, transition: 'opacity 0.55s cubic-bezier(0.16,1,0.3,1)', pointerEvents: 'none' }}
                >
                  <div ref={(el) => { if (el) bgInners.current[i] = el }} className="absolute will-change-transform" style={{ inset: '-6%' }}>
                    <img src={row.img} alt="" className="ri-zoom-layer h-full w-full object-cover" style={{ objectPosition: row.pos ?? '50% 50%' }} loading="lazy" decoding="async" draggable={false} />
                  </div>
                  <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.65)' }} />
                </div>

                {/* المحتوى */}
                <div
                  className="relative mx-auto flex flex-col gap-3 md:grid md:h-full md:items-center md:gap-[clamp(1.2rem,3vw,3rem)] md:[grid-template-columns:auto_minmax(220px,340px)_1fr_auto]"
                  style={{
                    padding: 'clamp(1.8rem, 3.5vw, 3rem) clamp(1.5rem, 5vw, 5rem)',
                    minHeight: 'clamp(150px, 18vw, 230px)',
                    maxWidth: '1280px',
                  }}
                >
                  {/* الرقم */}
                  <span
                    data-s2-num
                    className="order-1 inline-flex items-center justify-center shrink-0"
                    style={{
                      width: '34px', height: '34px', borderRadius: '50%',
                      border: `1px solid ${isOn ? WHITE : 'rgba(255,255,255,0.4)'}`,
                      fontFamily: FONT, fontSize: '0.8rem', fontWeight: 500, color: WHITE,
                      transition: 'border-color 0.4s ease',
                    }}
                  >
                    {i + 1}
                  </span>

                  {/* الوصف */}
                  <p
                    className="order-3 md:order-none"
                    style={{
                      fontFamily: FONT, fontSize: 'clamp(0.85rem, 1vw, 1rem)', lineHeight: 1.7,
                      color: isOn ? WHITE : BODY, margin: 0, maxWidth: '40ch', textAlign: 'start',
                      transition: 'color 0.35s ease',
                    }}
                  >
                    <Words text={row.body} />
                  </p>

                  {/* العنوان الكبير */}
                  <h3
                    className="order-2 md:order-none justify-self-start text-right md:text-left"
                    style={{
                      fontFamily: FONT, fontSize: 'clamp(1.6rem, 4vw, 2.7rem)', fontWeight: 400,
                      lineHeight: 1.2, margin: 0, color: WHITE,
                      textDecoration: isOn ? 'underline' : 'none', textUnderlineOffset: '0.12em',
                      textDecorationThickness: '2px', textDecorationColor: YELLOW,
                      transition: 'text-decoration-color 0.4s ease',
                    }}
                  >
                    <span data-s2-word className="inline-block" style={{ willChange: 'opacity, filter' }}>
                      {row.title}
                    </span>
                  </h3>

                  {/* السهم (عند المرور) */}
                  <span
                    aria-hidden
                    className="shrink-0 hidden md:inline-block"
                    style={{
                      fontSize: 'clamp(1.8rem, 3vw, 3rem)', lineHeight: 1, color: WHITE,
                      opacity: isOn ? 1 : 0, transform: isOn ? 'translateX(0)' : 'translateX(-12px)',
                      transition: 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.16,1,0.3,1)',
                    }}
                  >
                    →
                  </span>
                </div>
              </div>
            </div>
          )
        })}

        <span data-s2-line style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'right center' }} />
      </div>
    </section>
  )
}
