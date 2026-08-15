import { useRef, useState, useCallback } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Faq2Section — أسئلة شائعة بعمودين (عنوان يسار + أكورديون يمين)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح تفاعلي قابل لإعادة الاستخدام:
 *  • يسار: عنوان كبير + فقرة وصف.
 *  • يمين: قائمة أكورديون مدمجة مع أيقونة شيفرون (⌄) تدور عند الفتح.
 *  • النقر يفتح/يغلق الإجابة بحركة ارتفاع ناعمة وراقية.
 *  • عند التمرير: النصوص تظهر كلمة-كلمة من اليسار مع بلور ناعم.
 *
 * نفس منطق حركة FaqSection تمامًا.
 * لإعادة الاستخدام لاحقًا: عدّل HEADING / INTRO + مصفوفة ITEMS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK    = '#1A1A1A'
const ANSWER = '#6e6e6e'
const INTRO  = '#8a8a8a'
const LINE   = 'rgba(0,0,0,0.10)'
const FONT   = "'Instrument Sans', system-ui, sans-serif"

const HEADING = 'Frequently Asked Questions'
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
      data-faq2-word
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

export function Faq2Section() {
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
        const inner = panel.querySelector('[data-faq2-inner]')
        gsap.set(panel, { height: 0, overflow: 'hidden' })
        gsap.set(inner, { opacity: 0, y: 8, filter: 'blur(6px)' })
      })

      const words = q('[data-faq2-word]')
      const lines = q('[data-faq2-line]')
      const icons = q('[data-faq2-icon]')

      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(lines, { opacity: 0, scaleX: 0, transformOrigin: 'left center' })
      gsap.set(icons, { opacity: 0, x: 8 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(words, { opacity: 1, filter: 'blur(0px)' })
        gsap.set(lines, { opacity: 1, scaleX: 1 })
        gsap.set(icons, { opacity: 1, x: 0 })
        return
      }

      // ظهور مربوط بالتمرير (scrub): النص أولًا ثم الخطوط بعده — وينعكس عند الرجوع.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 50%', end: 'top 10%', scrub: 1 },
      })

      tl.to(words, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power2.out', stagger: 0.03,
      }, 0)
      tl.to(icons, {
        opacity: 1, x: 0,
        duration: 0.6, ease: 'power2.out', stagger: 0.06,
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
      const inner = panel.querySelector('[data-faq2-inner]')
      gsap.killTweensOf(panel)
      gsap.killTweensOf(inner)
      if (reduce) { gsap.set(panel, { height: 0 }); gsap.set(inner, { opacity: 0 }); return }
      gsap.to(inner, { opacity: 0, y: 8, filter: 'blur(6px)', duration: 0.3, ease: 'power2.in' })
      gsap.to(panel, { height: 0, duration: 0.5, ease: 'power3.inOut' })
    }

    const expand = (panel: HTMLDivElement | null) => {
      if (!panel) return
      const inner = panel.querySelector('[data-faq2-inner]')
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
      id="faq-2"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: '#f6f6f7',
        padding:         'clamp(4rem, 9vw, 9rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="mx-auto grid grid-cols-1 lg:grid-cols-2 items-start"
        style={{ maxWidth: '1280px', gap: 'clamp(2.5rem, 6vw, 6rem)' }}
      >
        {/* ── يسار: العنوان + الوصف ── */}
        <div>
          <h2
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(2rem, 3.4vw, 3.2rem)',
              fontWeight:    500,
              lineHeight:    1.12,
              letterSpacing: '-0.02em',
              color:         INK,
              margin:        0,
            }}
          >
            {renderWords(HEADING)}
          </h2>

          <p
            style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.98rem, 1.2vw, 1.15rem)',
              fontWeight: 400,
              lineHeight: 1.6,
              color:      INTRO,
              maxWidth:   '34ch',
              margin:     'clamp(1.4rem, 3vw, 2.2rem) 0 0',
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
                    data-faq2-line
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
                        data-faq2-inner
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

                  <span data-faq2-icon style={{ marginTop: '0.2em' }}>
                    <Chevron open={isOpen} />
                  </span>
                </button>
              </div>
            )
          })}

          {/* الفاصل السفلي */}
          <span
            data-faq2-line
            style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }}
          />
        </div>
      </div>
    </section>
  )
}
