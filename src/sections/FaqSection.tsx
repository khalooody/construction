import { useRef, useState, useCallback } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * FaqSection — أكورديون الأسئلة الشائعة (FAQ)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح تفاعلي قابل لإعادة الاستخدام:
 *  • صفوف مرقّمة (01..) + عنوان كبير + أيقونة (× مفتوح / ✦ مغلق).
 *  • النقر على الصف يفتح/يغلق الإجابة بحركة ارتفاع ناعمة وراقية.
 *  • عند التمرير: العناوين تظهر كلمة-كلمة من اليسار مع بلور ناعم.
 *
 * الحركة:
 *  • فتح/غلق: height (0 ↔ auto) + opacity/blur للمحتوى — imperative GSAP.
 *  • ظهور أولي: كل كلمة opacity + blur بتتابع من اليسار (no x — لا تصادم).
 *
 * لإعادة الاستخدام لاحقًا: عدّل مصفوفة ITEMS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK    = '#1A1A1A'
const MUTED  = '#9a9a9a'
const ANSWER = '#6e6e6e'
const LINE   = 'rgba(0,0,0,0.10)'
const FONT   = "'Instrument Sans', system-ui, sans-serif"

type FaqItem = {
  id:       string
  question: string
  answer:   string
}

const ITEMS: FaqItem[] = [
  {
    id:       'battery',
    question: 'What Is The Expected Battery Life Of The Watch',
    answer:   'Each movement is engineered for an extended power reserve, holding its charge for up to seventy-two hours on a full wind. Quartz references run for several years before a routine service is recommended.',
  },
  {
    id:       'water',
    question: 'How Do I Maintain Water Resistance Over Time',
    answer:   'Gaskets and seals naturally age, so we advise a pressure test every two years. Avoid operating the crown or pushers underwater, and rinse with fresh water after exposure to salt or chlorine.',
  },
  {
    id:       'warranty',
    question: 'Does The Warranty Cover Mechanical Servicing',
    answer:   'Your purchase includes a comprehensive international warranty covering manufacturing defects. Periodic maintenance and wear components fall outside the warranty but are handled by our certified horologists.',
  },
  {
    id:       'strap',
    question: 'Can The Strap Be Customized Or Replaced',
    answer:   'Every case is fitted with a quick-release system, allowing straps to be exchanged in seconds. Our atelier offers a curated range of leathers, bracelets and rubber options tailored to each reference.',
  },
]

/** يقسم النص لكلمات داخل span قابلة للأنيميشن (opacity + blur فقط) */
function renderWords(text: string) {
  return text.split(' ').map((word, i) => (
    <span
      key={i}
      data-faq-word
      className="inline-block"
      style={{ willChange: 'opacity, filter' }}
    >
      {word}
      {' '}
    </span>
  ))
}

/** أيقونة التبديل: + يدور 45° ليصبح × عند الفتح */
function ToggleIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="22" height="22" viewBox="0 0 24 24"
      className="shrink-0"
      stroke={INK} strokeWidth="1.5" strokeLinecap="round"
      style={{
        transform:  open ? 'rotate(45deg)' : 'rotate(0deg)',
        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-hidden
    >
      <line x1="12" y1="4" x2="12" y2="20" />
      <line x1="4"  y1="12" x2="20" y2="12" />
    </svg>
  )
}

export function FaqSection() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(-1)
  const openRef = useRef(-1)

  /** أغلفة الإجابات — مفهرسة لتطابق ITEMS */
  const answerRefs = useRef<(HTMLDivElement | null)[]>(Array(ITEMS.length).fill(null))

  // ── الحالة الأولية + ظهور الكلمات عند التمرير ──
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      // كل الإجابات مغلقة افتراضيًا
      answerRefs.current.forEach((panel) => {
        if (!panel) return
        const inner = panel.querySelector('[data-faq-inner]')
        gsap.set(panel, { height: 0, overflow: 'hidden' })
        gsap.set(inner, { opacity: 0, y: 8, filter: 'blur(6px)' })
      })

      const words = q('[data-faq-word]')
      const lines = q('[data-faq-line]')
      const nums  = q('[data-faq-num]')
      const icons = q('[data-faq-icon]')

      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(lines, { opacity: 0, scaleX: 0, transformOrigin: 'left center' })
      gsap.set(nums,  { opacity: 0, y: 6 })
      gsap.set(icons, { opacity: 0, x: 8 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(words, { opacity: 1, filter: 'blur(0px)' })
        gsap.set(lines, { opacity: 1, scaleX: 1 })
        gsap.set(nums,  { opacity: 1, y: 0 })
        gsap.set(icons, { opacity: 1, x: 0 })
        return
      }

      // ظهور مربوط بالتمرير (scrub) فينعكس عند الرجوع للأعلى:
      // النص أولًا (أرقام + كلمات + أيقونات) ثم تُكشف الخطوط بعده.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 50%', end: 'top 10%', scrub: 1 },
      })

      tl.to(nums, {
        opacity: 1, y: 0,
        duration: 0.6, ease: 'power2.out', stagger: 0.06,
      }, 0)
      tl.to(icons, {
        opacity: 1, x: 0,
        duration: 0.6, ease: 'power2.out', stagger: 0.06,
      }, 0)
      tl.to(words, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power2.out', stagger: 0.03,
      }, 0)
      // الخطوط تظهر بعد اكتمال ظهور النص
      tl.to(lines, {
        opacity: 1, scaleX: 1,
        duration: 0.7, ease: 'power2.out', stagger: 0.08,
      }, '>')

    },
    { scope: root },
  )

  // ── النقر: فتح/غلق بحركة ارتفاع ناعمة ──
  const toggle = useCallback((index: number) => {
    const prev = openRef.current
    const next = prev === index ? -1 : index
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    openRef.current = next
    setOpen(next)

    const collapse = (panel: HTMLDivElement | null) => {
      if (!panel) return
      const inner = panel.querySelector('[data-faq-inner]')
      gsap.killTweensOf(panel)
      gsap.killTweensOf(inner)
      if (reduce) { gsap.set(panel, { height: 0 }); gsap.set(inner, { opacity: 0 }); return }
      gsap.to(inner, { opacity: 0, y: 8, filter: 'blur(6px)', duration: 0.3, ease: 'power2.in' })
      gsap.to(panel, { height: 0, duration: 0.5, ease: 'power3.inOut' })
    }

    const expand = (panel: HTMLDivElement | null) => {
      if (!panel) return
      const inner = panel.querySelector('[data-faq-inner]')
      gsap.killTweensOf(panel)
      gsap.killTweensOf(inner)
      if (reduce) { gsap.set(panel, { height: 'auto' }); gsap.set(inner, { opacity: 1, y: 0, filter: 'blur(0px)' }); return }
      gsap.set(panel, { height: 'auto' })
      const target = panel.offsetHeight
      gsap.fromTo(panel,
        { height: 0 },
        {
          height: target,
          duration: 0.62,
          ease: 'power3.out',
          onComplete: () => gsap.set(panel, { height: 'auto' }),
        },
      )
      gsap.fromTo(inner,
        { opacity: 0, y: 10, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', delay: 0.08 },
      )
    }

    // أغلق السابق (لو كان مختلفًا) وافتح/أغلق الجديد
    if (prev !== -1 && prev !== index) collapse(answerRefs.current[prev])
    if (next === -1) collapse(answerRefs.current[index])
    else expand(answerRefs.current[index])
  }, [])

  return (
    <section
      id="faq"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: '#f6f6f7',
        padding:         'clamp(4rem, 9vw, 9rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1100px' }}>
        {ITEMS.map((item, i) => {
          const isOpen = open === i
          return (
            <div key={item.id}>
              {/* الفاصل العلوي */}
              {i > 0 && (
                <span
                  data-faq-line
                  style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }}
                />
              )}

              {/* الصف القابل للنقر */}
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="w-full text-left grid items-start"
                style={{
                  gridTemplateColumns: 'auto 1fr auto',
                  gap:        'clamp(1.2rem, 3vw, 2.5rem)',
                  padding:    'clamp(1.6rem, 3vw, 2.4rem) 0',
                  background: 'transparent',
                  cursor:     'pointer',
                }}
              >
                {/* الرقم */}
                <span
                  data-faq-num
                  style={{
                    fontFamily:    FONT,
                    fontSize:      'clamp(0.75rem, 1vw, 0.9rem)',
                    fontWeight:    400,
                    letterSpacing: '0.05em',
                    color:         MUTED,
                    marginTop:     '0.5em',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* العنوان + الإجابة */}
                <div className="min-w-0">
                  <h3
                    style={{
                      fontFamily:    FONT,
                      fontSize:      'clamp(1.4rem, 2.6vw, 2.3rem)',
                      fontWeight:    400,
                      lineHeight:    1.2,
                      letterSpacing: '-0.01em',
                      color:         INK,
                      margin:        0,
                    }}
                  >
                    {renderWords(item.question)}
                  </h3>

                  {/* لوح الإجابة — يتحكم GSAP في ارتفاعه */}
                  <div
                    ref={(el) => { answerRefs.current[i] = el }}
                    style={{ height: 0, overflow: 'hidden' }}
                  >
                    <p
                      data-faq-inner
                      style={{
                        fontFamily: FONT,
                        fontSize:   'clamp(0.95rem, 1.2vw, 1.1rem)',
                        fontWeight: 400,
                        lineHeight: 1.65,
                        color:      ANSWER,
                        maxWidth:   '60ch',
                        margin:     'clamp(0.9rem, 1.8vw, 1.4rem) 0 0',
                      }}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>

                {/* الأيقونة */}
                <span data-faq-icon style={{ marginTop: '0.15em' }}>
                  <ToggleIcon open={isOpen} />
                </span>
              </button>
            </div>
          )
        })}

        {/* الفاصل السفلي */}
        <span
          data-faq-line
          style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }}
        />
      </div>
    </section>
  )
}
