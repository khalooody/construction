import { useRef, useState, useCallback } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { RevealText } from '@/components/RevealText'
import { FONT } from '@/lib/fonts'
import { useGoldHover, GOLD } from '@/lib/useGoldHover'
import { useNavigation } from '@/lib/navigation'
import { useT } from '@/lib/i18n'

/**
 * Features4Section — "مشاريعنا المنفذة"
 * ═══════════════════════════════════════════════════════════════════
 * أكورديون تفاعلي: قائمة مشاريع (يسار) + صورة كبيرة (يمين).
 * المشروع النشط يعرض: وصف + صف إحصائيات + رابط تفاصيل.
 * لتخصيصه: عدّل مصفوفة PROJECTS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK   = '#1A1A1A'
const MUTED = '#c0c0c0'

const BASE_SCALE = 1.16
const DRIFT = 10

type Stat = { value: string; label: string }

type Project = {
  id:    string
  title: string
  description: string
  image: string
  href:  string
  stats: Stat[]
}

/** صور المشاريع — مستقلة عن اللغة لتبقى ثابتة في منطق التبديل.
 *  ⚠ الترتيب هنا مقترن بترتيب PROJECTS موضعاً بموضع: منطق التلاشي يقرأ
 *  `IMAGES[index]` بحسب المشروع النشط. أيّ إعادة ترتيب للقائمة تستلزم إعادة
 *  الترتيب هنا معها، وإلا ظهرت صورة مشروع آخر. */
const IMAGES = ['/King-fahad-bridge.webp', '/Doube-cross-sadia.webp', '/cross-road-salman.webp', '/red-sea-bridge.webp']

export function Features4Section() {
  const { navigate } = useNavigation()
  const t = useT()
  const VALUE = t('القيمة الأجمالية', 'Total value')
  const MONTHS = t('شهراً مدة التنفيذ', 'months on site')
  const PROJECTS: Project[] = [
    {
      id: 'king-fahd-ring', image: IMAGES[0], href: '#projects',
      title: t('طريق الملك فهد الدائري', 'King Fahd Ring Road'),
      description: t('تنفيذ 38 كيلومتراً من الطريق السريع ذي المسارين شاملاً أعمال الحفر والردم وطبقات الأساس والرصف الأسفلتي وجسرين علويين. سُلّم المشروع قبل الموعد المحدد بثلاثة أسابيع.', '38 km of dual-carriageway highway including earthworks, base courses, asphalt paving and two overpasses. Delivered three weeks ahead of schedule.'),
      stats: [
        { value: '95M', label: VALUE },
        { value: '22',  label: MONTHS },
        { value: t('38 كم', '38 km'), label: t('طول الطريق', 'Road length') },
        { value: '5',   label: t('جسور علوية منفذة', 'overpasses built') },
      ],
    },
    {
      id: 'main-gate-interchange', image: IMAGES[1], href: '#projects',
      title: t('تبادل البوابة الرئيسية', 'Main Gate Interchange'),
      description: t('تنفيذ تبادل البوابة الرئيسية لأحد المشاريع الكبرى شاملاً الطرق المؤدية وأنظمة الصرف والإنارة وفق المعايير السعودية.', 'Building the main-gate interchange for a major project including access roads, drainage and lighting to Saudi standards.'),
      stats: [
        { value: '85M', label: VALUE },
        { value: '18',  label: MONTHS },
        { value: t('12 كم', '12 km'), label: t('طول الطرق', 'Roads length') },
        { value: '3',   label: t('جسور منفذة', 'bridges built') },
      ],
    },
    {
      id: 'king-abdulaziz-interchange', image: IMAGES[2], href: '#projects',
      title: t('تبادل طريق الملك عبدالعزيز', 'King Abdulaziz Interchange'),
      description: t('تصميم وتنفيذ تبادل مروري متعدد المستويات لتسهيل انسياب الحركة في أحد أكثر تقاطعات المدينة ازدحاماً، مع جسور خرسانية مسبقة الإجهاد.', "Designing and building a multi-level interchange to ease flow at one of the city's busiest junctions, with pre-stressed concrete bridges."),
      stats: [
        { value: '120M', label: VALUE },
        { value: '26',   label: MONTHS },
        { value: '4',    label: t('مستويات التبادل', 'interchange levels') },
        { value: '7',    label: t('جسور منفذة', 'bridges built') },
      ],
    },
    {
      id: 'red-sea-corridor', image: IMAGES[3], href: '#projects',
      title: t('جسر ممر البحر الأحمر', 'Red Sea Corridor Bridge'),
      description: t('جسر خرساني علوي بطول 1.2 كيلومتر ينفذ ضمن مشروع تطوير الواجهة البحرية بأعلى معايير مقاومة الإجهاد والعوامل البيئية.', 'A 1.2 km elevated concrete bridge built within the waterfront development to the highest fatigue and environmental resistance standards.'),
      stats: [
        { value: '210M', label: VALUE },
        { value: '30',   label: MONTHS },
        { value: t('1.2 كم', '1.2 km'), label: t('طول الجسر', 'Bridge length') },
        { value: '18',   label: t('ركيزة خرسانية', 'concrete piers') },
      ],
    },
  ]
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  const {
    btnRef:       exploreBtnRef,
    fillRef:      exploreFillRef,
    onMouseEnter: onExploreEnter,
    onMouseLeave: onExploreLeave,
  } = useGoldHover({ mode: 'fill-bottom', borderColor: INK })
  const activeRef = useRef(0)
  const tlRef     = useRef<gsap.core.Timeline | null>(null)

  const slotA    = useRef<HTMLImageElement>(null)
  const slotB    = useRef<HTMLImageElement>(null)
  const frontIsA = useRef(true)

  const imgFrame = useRef<HTMLDivElement>(null)
  const imgInner = useRef<HTMLDivElement>(null)

  const descRefs = useRef<(HTMLDivElement | null)[]>(Array(PROJECTS.length).fill(null))

  useGSAP(() => {
    gsap.set(imgInner.current, { scale: BASE_SCALE })
    gsap.set(slotA.current, { zIndex: 2, opacity: 1, yPercent: 0, scale: 1 })
    gsap.set(slotB.current, { zIndex: 1, opacity: 0, yPercent: 0, scale: 1 })

    descRefs.current.forEach((el, i) => {
      if (!el) return
      const kids = el.querySelectorAll('p, a, [data-f4-stats]')
      gsap.set(el, {
        height:        i === 0 ? 'auto' : 0,
        overflow:      'hidden',
        pointerEvents: i === 0 ? 'auto' : 'none',
      })
      gsap.set(kids, { opacity: 1, yPercent: 0 })
    })
  }, { scope: root })

  useGSAP(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const q = gsap.utils.selector(el)

    gsap.from(q('[data-f4-head] [data-rt-word]'), {
      opacity: 0,
      x: 40,
      filter: 'blur(6px)',
      stagger: 0.04,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 65%', end: 'top 20%', scrub: 1 },
    })

    gsap.fromTo(
      imgInner.current,
      { yPercent: 8 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 45%', scrub: 1 },
      },
    )

    // تُخفى عناصر القائمة فوراً ثم تظهر بسلاسة عند الوصول — بدل أن تظهر ثم تقفز للاختفاء.
    gsap.set(q('[data-f4-list] > *'), { opacity: 0, y: 24 })
    gsap.to(q('[data-f4-list] > *'), {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 78%', once: true },
    })

    const xTo   = gsap.quickTo(imgInner.current, 'x', { duration: 0.7, ease: 'power3.out' })
    const yTo   = gsap.quickTo(imgInner.current, 'y', { duration: 0.7, ease: 'power3.out' })
    const clamp = gsap.utils.clamp(-1, 1)

    const onMove = (e: MouseEvent) => {
      const f = imgFrame.current
      if (!f) return
      const r = f.getBoundingClientRect()
      xTo(clamp((e.clientX - (r.left + r.width  / 2)) / (r.width  / 2)) * DRIFT)
      yTo(clamp((e.clientY - (r.top  + r.height / 2)) / (r.height / 2)) * DRIFT)
    }
    const onLeave = () => { xTo(0); yTo(0) }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)

    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, { scope: root })

  const handleSelect = useCallback((index: number) => {
    if (index === activeRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      activeRef.current = index
      setActive(index)
      return
    }

    const prev = activeRef.current
    activeRef.current = index

    if (tlRef.current) {
      tlRef.current.kill()
      const f = frontIsA.current ? slotA.current : slotB.current
      const b = frontIsA.current ? slotB.current : slotA.current
      gsap.set(f, { opacity: 1, yPercent: 0, scale: 1, zIndex: 2 })
      gsap.set(b, { opacity: 0, yPercent: 0, scale: 1, zIndex: 1 })
    }

    const front = frontIsA.current ? slotA.current : slotB.current
    const back  = frontIsA.current ? slotB.current : slotA.current

    if (back) {
      // IMAGES ثابتة على مستوى الوحدة بخلاف PROJECTS التي تُبنى مع كل رسم —
      // فقراءتها هنا تُبقي هذا الـcallback مستقرّاً بلا اعتماديات متغيّرة.
      back.src = IMAGES[index]
      back.alt = ''
      gsap.set(back, { yPercent: 12, opacity: 0, scale: 1.05, zIndex: 2 })
    }
    if (front) gsap.set(front, { zIndex: 1 })

    const tl = gsap.timeline({
      onComplete: () => {
        frontIsA.current = !frontIsA.current
        if (front) gsap.set(front, { opacity: 0, yPercent: 0, scale: 1, zIndex: 1 })
      },
    })

    tl.to(front, { yPercent: -10, opacity: 0, scale: 0.97, duration: 0.65, ease: 'power4.in' }, 0)
    tl.to(back,  { yPercent: 0,   opacity: 1, scale: 1,    duration: 0.9,  ease: 'power4.out' }, 0.06)

    const prevDesc = descRefs.current[prev]
    if (prevDesc) {
      tl.set(prevDesc, { pointerEvents: 'none' }, 0)
      tl.to(prevDesc.querySelectorAll('[data-rt-word], a, [data-f4-stats]'), {
        opacity: 0, x: 16, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in',
      }, 0)
      tl.to(prevDesc, { height: 0, duration: 0.5, ease: 'power3.inOut' }, 0.15)
    }

    const nextDesc = descRefs.current[index]
    if (nextDesc) {
      tl.set(nextDesc, { pointerEvents: 'auto' }, 0.42)
      tl.to(nextDesc, { height: 'auto', duration: 0.55, ease: 'power3.out' }, 0.42)
      tl.fromTo(
        nextDesc.querySelectorAll('[data-rt-word], a, [data-f4-stats]'),
        { opacity: 0, x: 28, filter: 'blur(8px)' },
        { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.6, stagger: 0.035, ease: 'power2.out' },
        0.5,
      )
    }

    tlRef.current = tl
    setActive(index)
  }, [])

  return (
    <section
      id="features-4"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── العنوان ── */}
      <div data-f4-head className="flex flex-col items-center text-center">
        <RevealText
          as="h2"
          split="words"
          text={t('مشاريعنا المنفذة', 'Our Delivered Projects')}
          style={{
            fontFamily: FONT, fontSize: 'clamp(2rem, 4.5vw, 4rem)', fontWeight: 500,
            color: INK, margin: 0,
          }}
        />
        <span style={{
          display: 'block', width: '2.4rem', height: '2px', background: INK,
          margin: 'clamp(1rem, 2vw, 1.6rem) 0 0',
        }} />
      </div>

      {/* ── عمودان ── */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 items-start"
        style={{ gap: 'clamp(2rem, 5vw, 5rem)', marginTop: 'clamp(2.5rem, 5vw, 4.5rem)' }}
      >
        {/* قائمة المشاريع — تظهر يسار في RTL */}
        <div className="flex flex-col">
        <ul data-f4-list className="flex flex-col" style={{ listStyle: 'none', margin: 0, padding: 0, textAlign: 'start' }}>
          {PROJECTS.map((item, index) => {
            const isActive = index === active
            return (
              <li key={item.id} style={{ paddingBottom: 'clamp(1.2rem, 2.2vw, 2rem)' }}>
                <button
                  type="button"
                  onClick={() => handleSelect(index)}
                  className="block w-full"
                  style={{
                    fontFamily: FONT, fontSize: 'clamp(1.5rem, 2.6vw, 2.4rem)', fontWeight: 500,
                    lineHeight: 1.25, color: isActive ? INK : MUTED, background: 'none', border: 'none',
                    padding: 0, textAlign: 'start',
                    cursor: isActive ? 'default' : 'pointer', transition: 'color 0.55s ease',
                  }}
                >
                  {item.title}
                </button>

                <div ref={(el) => { descRefs.current[index] = el }}>
                  <div style={{ paddingTop: 'clamp(0.9rem, 1.4vw, 1.2rem)' }}>
                    <RevealText
                      as="p"
                      split="words"
                      text={item.description}
                      style={{
                        fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.02vw, 1.02rem)', lineHeight: 1.95,
                        color: '#737373', fontWeight: 400, maxWidth: '100%', margin: '0 0 1.4rem',
                      }}
                    />

                    {/* صف الإحصائيات */}
                    <div
                      data-f4-stats
                      className="grid"
                      style={{
                        gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem',
                        borderTop: '1px solid rgba(17,17,17,0.12)', borderBottom: '1px solid rgba(17,17,17,0.12)',
                        padding: '1.2rem 0', margin: '0 0 1.2rem',
                      }}
                    >
                      {item.stats.map((s, si) => (
                        <div key={si} style={{ textAlign: 'center' }}>
                          <div style={{ fontFamily: FONT, fontSize: 'clamp(1.1rem, 1.6vw, 1.6rem)', fontWeight: 400, color: '#737373', lineHeight: 1 }}>
                            {s.value}
                          </div>
                          <div style={{ fontFamily: FONT, fontSize: 'clamp(0.65rem, 0.78vw, 0.78rem)', fontWeight: 400, color: '#737373', marginTop: '0.5rem' }}>
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <a
                      href={item.href}
                      className="inline-flex items-center"
                      style={{
                        fontFamily: FONT, fontSize: 'clamp(0.78rem, 0.9vw, 0.9rem)', fontWeight: 500,
                        color: INK, textDecoration: 'underline', textUnderlineOffset: '4px',
                        textDecorationColor: INK, transition: 'color 0.25s ease, text-decoration-color 0.25s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = GOLD; e.currentTarget.style.textDecorationColor = GOLD }}
                      onMouseLeave={e => { e.currentTarget.style.color = INK;  e.currentTarget.style.textDecorationColor = INK }}
                    >
                      {t('شاهد التفاصيل', 'View details')}
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

          {/* ── زر أسفل القائمة ── */}
          <a
            ref={exploreBtnRef}
            href="#projects"
            onClick={(e) => { e.preventDefault(); navigate('projects') }}
            className="relative inline-flex items-center self-start overflow-hidden"
            style={{
              border: `1px solid ${INK}`, color: INK, background: 'transparent',
              padding: '0.9rem 2rem', fontFamily: FONT, fontSize: 'clamp(0.85rem, 1vw, 0.95rem)', fontWeight: 500,
              marginTop: 'clamp(1rem, 2vw, 2rem)',
            }}
            onMouseEnter={onExploreEnter}
            onMouseLeave={onExploreLeave}
          >
            <span ref={exploreFillRef} aria-hidden className="pointer-events-none absolute inset-0" />
            <span data-gold-label className="relative z-10">{t('أستكشف المزيد من مشاريعنا', 'Explore more of our projects')}</span>
          </a>
        </div>

        {/* الصورة — تظهر يمين في RTL */}
        <div ref={imgFrame} data-f4-image className="relative overflow-hidden w-full order-first" style={{ aspectRatio: '1 / 1' }}>
          <div ref={imgInner} className="absolute inset-0" style={{ willChange: 'transform' }}>
            <img ref={slotA} src={PROJECTS[0].image} alt={PROJECTS[0].title} className="absolute inset-0 h-full w-full object-cover object-center" style={{ willChange: 'transform, opacity' }} loading="lazy" decoding="async" />
            <img ref={slotB} src={PROJECTS[0].image} alt="" className="absolute inset-0 h-full w-full object-cover object-center" style={{ willChange: 'transform, opacity' }} loading="lazy" decoding="async" />
          </div>

        </div>
      </div>
    </section>
  )
}
