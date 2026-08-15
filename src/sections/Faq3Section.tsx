import { useRef, useState, useCallback } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Faq3Section — أسئلة شائعة (عنوان مزاح + وصف منخفض + أكورديون يمين)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح تفاعلي قابل لإعادة الاستخدام:
 *  • يسار: عنوان من سطرين (السطر الثاني مُزاح) + فقرة وصف منخفضة ومُزاحة.
 *  • يمين: قائمة أكورديون مع شيفرون (⌄) يدور عند الفتح.
 *  • كل العناصر (الكلمات + الخطوط + الأيقونات) مخفية ثم تظهر عند التمرير.
 *  • النقر يفتح/يغلق الإجابة بحركة ارتفاع ناعمة (نفس منطق FaqSection).
 *
 * لإعادة الاستخدام لاحقًا: عدّل HEADING_* / INTRO + مصفوفة ITEMS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK    = '#1A1A1A'
const ANSWER = '#6e6e6e'
const INTRO  = '#8a8a8a'
const LINE   = 'rgba(0,0,0,0.10)'
const FONT   = "'Instrument Sans', system-ui, sans-serif"

const HEADING_LINE1 = 'Frequently'
const HEADING_LINE2 = 'Asked Questions'
const INTRO_TEXT =
  'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year Why vintage-inspired, ultra-thin profiles are dominating the.'

type FaqItem = {
  id:       string
  question: string
  answer:   string
}

const ITEMS: FaqItem[] = [
  {
    id:       'battery',
    question: 'What is the expected battery life of the watch',
    answer:   'Each movement is engineered for an extended power reserve, holding its charge for up to seventy-two hours on a full wind. Quartz references run for several years before a routine service is recommended.',
  },
  {
    id:       'water',
    question: 'How do I maintain water resistance over time',
    answer:   'Gaskets and seals naturally age, so we advise a pressure test every two years. Avoid operating the crown or pushers underwater, and rinse with fresh water after exposure to salt or chlorine.',
  },
  {
    id:       'warranty',
    question: 'Does the warranty cover mechanical servicing',
    answer:   'Your purchase includes a comprehensive international warranty covering manufacturing defects. Periodic maintenance and wear components fall outside the warranty but are handled by our certified horologists.',
  },
  {
    id:       'strap',
    question: 'Can the strap be customized or replaced',
    answer:   'Every case is fitted with a quick-release system, allowing straps to be exchanged in seconds. Our atelier offers a curated range of leathers, bracelets and rubber options tailored to each reference.',
  },
  {
    id:       'shipping',
    question: 'How is the timepiece packaged and shipped',
    answer:   'Each order is presented in a signed presentation box with full documentation, then shipped fully insured via a tracked courier requiring signature on delivery.',
  },
]

/** يقسم النص لكلمات داخل span قابلة للأنيميشن (opacity + blur فقط) */
function renderWords(text: string) {
  return text.split(' ').map((word, i) => (
    <span
      key={i}
      data-faq3-word
      className="inline-block"
      style={{ willChange: 'opacity, filter' }}
    >
      {word}
      {' '}
    </span>
  ))
}

/** شيفرون يدور 180° عند الفتح */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className="shrink-0"
      style={{
        transform:  open ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-hidden
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export function Faq3Section() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(-1)
  const openRef = useRef(-1)

  /** أغلفة الإجابات — مفهرسة لتطابق ITEMS */
  const answerRefs = useRef<(HTMLDivElement | null)[]>(Array(ITEMS.length).fill(null))

  // ── إخفاء كل العناصر + ظهورها عند التمرير ──
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      // كل الإجابات مغلقة افتراضيًا
      answerRefs.current.forEach((panel) => {
        if (!panel) return
        const inner = panel.querySelector('[data-faq3-inner]')
        gsap.set(panel, { height: 0, overflow: 'hidden' })
        gsap.set(inner, { opacity: 0, y: 8, filter: 'blur(6px)' })
      })

      const words = q('[data-faq3-word]')
      const lines = q('[data-faq3-line]')
      const icons = q('[data-faq3-icon]')

      // إخفاء كل شيء قبل التمرير
      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(lines, { opacity: 0, scaleX: 0, transformOrigin: 'left center' })
      gsap.set(icons, { opacity: 0, x: 8 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(words, { opacity: 1, filter: 'blur(0px)' })
        gsap.set(lines, { opacity: 1, scaleX: 1 })
        gsap.set(icons, { opacity: 1, x: 0 })
        return
      }

      // ظهور مربوط بالتمرير (scrub): النص أولًا (كلمات + أيقونات) ثم الخطوط — وينعكس عند الرجوع.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 50%', end: 'top 10%', scrub: 1 },
      })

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

  // ── النقر: فتح/غلق بحركة ارتفاع ناعمة (نفس منطق FaqSection) ──
  const toggle = useCallback((index: number) => {
    const prev = openRef.current
    const next = prev === index ? -1 : index
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    openRef.current = next
    setOpen(next)

    const collapse = (panel: HTMLDivElement | null) => {
      if (!panel) return
      const inner = panel.querySelector('[data-faq3-inner]')
      gsap.killTweensOf(panel)
      gsap.killTweensOf(inner)
      if (reduce) { gsap.set(panel, { height: 0 }); gsap.set(inner, { opacity: 0 }); return }
      gsap.to(inner, { opacity: 0, y: 8, filter: 'blur(6px)', duration: 0.3, ease: 'power2.in' })
      gsap.to(panel, { height: 0, duration: 0.5, ease: 'power3.inOut' })
    }

    const expand = (panel: HTMLDivElement | null) => {
      if (!panel) return
      const inner = panel.querySelector('[data-faq3-inner]')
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

    if (prev !== -1 && prev !== index) collapse(answerRefs.current[prev])
    if (next === -1) collapse(answerRefs.current[index])
    else expand(answerRefs.current[index])
  }, [])

  return (
    <section
      id="faq-3"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: '#f6f6f7',
        padding:         'clamp(4rem, 9vw, 9rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px' }}>

        {/* ── العنوان فوق العمودين ── */}
        <h2
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(2.2rem, 4vw, 4rem)',
            fontWeight:    500,
            lineHeight:    1.1,
            letterSpacing: '-0.02em',
            color:         INK,
            margin:        '0 0 clamp(2.5rem, 5vw, 5rem)',
          }}
        >
          <span className="block">{renderWords(HEADING_LINE1)}</span>
          <span className="block" style={{ paddingLeft: '1.6em' }}>{renderWords(HEADING_LINE2)}</span>
        </h2>

        {/* ── صف: الوصف يسار + الأكورديون يمين (يبدآن بنفس المستوى) ── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-start"
          style={{ gap: 'clamp(2.5rem, 6vw, 6rem)' }}
        >
          {/* يسار: الوصف */}
          <div>
            <p
              style={{
                fontFamily: FONT,
                fontSize:   'clamp(0.98rem, 1.2vw, 1.15rem)',
                fontWeight: 400,
                lineHeight: 1.6,
                color:      INTRO,
                maxWidth:   '32ch',
                margin:     '0',
                marginLeft: 'clamp(1rem, 6vw, 6rem)',
              }}
            >
              {renderWords(INTRO_TEXT)}
            </p>
          </div>

        {/* ── يمين: قائمة الأكورديون ── */}
        <div>
          {ITEMS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.id}>
                {i > 0 && (
                  <span
                    data-faq3-line
                    style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-start justify-between"
                  style={{
                    gap:        'clamp(1rem, 2vw, 2rem)',
                    padding:    'clamp(1.1rem, 2vw, 1.5rem) 0',
                    background: 'transparent',
                    cursor:     'pointer',
                  }}
                >
                  <div className="min-w-0">
                    <h3
                      style={{
                        fontFamily:    FONT,
                        fontSize:      'clamp(1rem, 1.4vw, 1.25rem)',
                        fontWeight:    400,
                        lineHeight:    1.3,
                        letterSpacing: '-0.005em',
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
                        data-faq3-inner
                        style={{
                          fontFamily: FONT,
                          fontSize:   'clamp(0.9rem, 1.1vw, 1rem)',
                          fontWeight: 400,
                          lineHeight: 1.62,
                          color:      ANSWER,
                          maxWidth:   '52ch',
                          margin:     'clamp(0.7rem, 1.4vw, 1.1rem) 0 0',
                        }}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>

                  <span data-faq3-icon style={{ marginTop: '0.2em' }}>
                    <Chevron open={isOpen} />
                  </span>
                </button>
              </div>
            )
          })}

          {/* الفاصل السفلي */}
          <span
            data-faq3-line
            style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }}
          />
        </div>
        </div>
      </div>
    </section>
  )
}
