import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { RevealText } from '@/components/RevealText'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Testimonials4Section — "Don't Take Our Word for It" (سلايدر آراء)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح قابل لإعادة الاستخدام:
 *  • عنوان + صورة (يسار) + مُرقّم (1..5) واقتباس (يمين).
 *  • الضغط على الرقم يبدّل الصورة والاقتباس بتأثير ناعم (fade + blur).
 *  • ظهور أولي: العنوان كلمة كلمة + العمودان تباعًا من اليسار، مربوط بالتمرير ويعكس.
 *
 * يعيد استخدام صور من سكاشن أخرى (الفريق / السوشيال).
 * لإعادة الاستخدام لاحقًا: عدّل العنوان + مصفوفة ITEMS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK   = '#1A1A1A'
const MUTED = '#b3b3b3'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

const HEADING_A = 'Don’t Take '          // أسود
const HEADING_B = 'Our Word for It'      // رمادي

type Item = {
  id:    string
  img:   string
  quote: string
}

const ITEMS: Item[] = [
  {
    id:    't1',
    img:   '/ourteam.png',
    quote: '“Michael was a great realtor. Such a hard worker, dedicated to helping us find the perfect neighborhood, price point and home. He’s a workaholic so he was available morning, noon and night. Tireless and dedicated. Would recommend him 100%!”',
  },
  {
    id:    't2',
    img:   '/social1.png',
    quote: '“From our first call to closing day the whole process felt effortless. They understood exactly what we were looking for and never pushed us toward anything that wasn’t right. Truly a five-star experience from start to finish.”',
  },
  {
    id:    't3',
    img:   '/social2.png',
    quote: '“We sold our home above asking in under a week. The marketing, the staging advice, the negotiation — every detail was handled with real expertise. We honestly could not have been happier with the result.”',
  },
  {
    id:    't4',
    img:   '/social3.png',
    quote: '“As first-time buyers we had a thousand questions, and every single one was answered with patience and honesty. We always felt like their only client. Highly recommended to anyone starting out.”',
  },
  {
    id:    't5',
    img:   '/team-khalid.webp',
    quote: '“Professional, responsive and genuinely kind. They turned what we expected to be a stressful move into something we actually enjoyed. We’ve already referred two friends and would do it again.”',
  },
]

export function Testimonials4Section() {
  const root  = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const firstRun = useRef(true)

  // ── Entrance reveal — word-by-word heading + columns cascade, scrubbed/reversible ──
  useBlogReveal(root)

  // ── Swap transition on active change ──
  useGSAP(
    () => {
      if (firstRun.current) { firstRun.current = false; return }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const q = gsap.utils.selector(root.current)

      gsap.fromTo(q('[data-t4-image]'),
        { opacity: 0, filter: 'blur(10px)', scale: 1.04 },
        { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.9, ease: 'power3.out' },
      )
      gsap.fromTo(q('[data-t4-quote]'),
        { opacity: 0, filter: 'blur(8px)', y: 14 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.8, ease: 'power3.out', delay: 0.08 },
      )
    },
    { scope: root, dependencies: [active] },
  )

  const item = ITEMS[active]

  return (
    <section
      id="testimonials-4"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: '#f0f0f0',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Heading — word by word from the left ── */}
      <div data-reveal>
        <h2
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.9rem, 3.6vw, 3.2rem)',
            fontWeight:    500,
            letterSpacing: '-0.01em',
            margin:        '0 0 clamp(2rem, 4vw, 3.5rem)',
          }}
        >
          <RevealText as="span" split="words" text={HEADING_A.trim()} color={INK} />{' '}
          <RevealText as="span" split="words" text={HEADING_B} color={MUTED} />
        </h2>
      </div>

      {/* ── Two columns — cascade in from the left ── */}
      <div style={{ maxWidth: '80%', margin: '0 auto' }}>
      <div
        data-cascade
        className="grid grid-cols-1 items-start"
        style={{
          gap: 'clamp(2.5rem, 5vw, 5rem)',
          gridTemplateColumns: 'minmax(0, 1fr) 700px',
        }}
      >
        {/* Image card with play overlay — smooth hover zoom */}
        <div
          className="img-zoom-frame relative overflow-hidden"
          style={{ aspectRatio: '4 / 3', width: '75%' }}
        >
          <div className="img-zoom absolute inset-0">
            <img
              data-t4-image
              src={item.img}
              alt="Client testimonial"
              className="h-full w-full object-cover object-center"
              style={{ willChange: 'transform, filter' }}
              loading="lazy"
              decoding="async"
            />
          </div>
          {/* Play triangle */}
          <button
            type="button"
            aria-label="Play testimonial video"
            className="absolute left-[12%] top-1/2 z-10 -translate-y-1/2 flex items-center justify-center transition-transform duration-300 hover:scale-110"
            style={{ width: '38px', height: '38px' }}
          >
            <svg width="22" height="26" viewBox="0 0 22 26" fill="#ffffff" aria-hidden
              style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.45))' }}>
              <path d="M0 0L22 13L0 26V0Z" />
            </svg>
          </button>
        </div>

        {/* Right: pager + quote */}
        <div className="flex flex-col">
          {/* Top divider */}
          <span style={{ display: 'block', height: '1px', background: 'rgba(0,0,0,0.18)', marginBottom: 'clamp(1.4rem, 2.5vw, 2rem)' }} />

          {/* Pager + quote mark */}
          <div className="flex items-center justify-between" style={{ marginBottom: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
            <div className="flex" style={{ gap: '0.6rem' }}>
              {ITEMS.map((it, i) => {
                const on = i === active
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Testimonial ${i + 1}`}
                    className="flex items-center justify-center rounded-full transition-colors duration-300"
                    style={{
                      width:      'clamp(34px, 3vw, 40px)',
                      height:     'clamp(34px, 3vw, 40px)',
                      border:     `1px solid ${on ? INK : 'rgba(0,0,0,0.18)'}`,
                      background: 'transparent',
                      color:      on ? INK : MUTED,
                      cursor:     on ? 'default' : 'pointer',
                      fontFamily: FONT,
                      fontSize:   '0.85rem',
                      fontWeight: 500,
                    }}
                  >
                    {i + 1}
                  </button>
                )
              })}
            </div>

            {/* Quote marks — two large closing curly quotes */}
            <span aria-hidden style={{
              fontFamily:    'Georgia, “Times New Roman”, serif',
              fontSize:      'clamp(2.8rem, 4.5vw, 4rem)',
              fontWeight:    500,
              lineHeight:    1,
              letterSpacing: '-0.05em',
              color:         INK,
              display:       'flex',
              gap:           '0.05em',
            }}>
              <span>&#x2019;</span>
              <span>&#x2019;</span>
            </span>
          </div>

          {/* Quote text */}
          <blockquote
            data-t4-quote
            style={{
              fontFamily: FONT,
              fontSize:   'clamp(1.05rem, 1.5vw, 1.45rem)',
              fontWeight: 400,
              lineHeight: 1.5,
              color:      INK,
              margin:     0,
            }}
          >
            {item.quote}
          </blockquote>
        </div>
      </div>
      </div>
    </section>
  )
}
