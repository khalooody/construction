import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Cta2Section — اشترك في النشرة البريدية (Newsletter) بخلفية صورة كاملة
 * ═══════════════════════════════════════════════════════════════════
 * سكشن داكن قابل لإعادة الاستخدام (نفس محرّك Cta1Section):
 *  • خلفية صورة كاملة + طبقة تعتيم + عنوان وسط + نموذج اشتراك.
 *  • النص يظهر كلمةً كلمة من اليسار مع بلور يتلاشى (مثل سكشن FAQ).
 *  • الخلفية: بارالاكس بطيء عند التمرير + حركة بسيطة تتبع الماوس.
 *
 * الصورة: public/cta-legacy-bg.png
 * لإعادة الاستخدام لاحقًا: عدّل HEADING_* / SUB / IMG فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const WHITE = '#ffffff'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

const IMG          = '/cta-bacground.webp'
const HEADING_L1   = 'Subscribe To'
const HEADING_L2   = 'Our Newsletter'
const SUBTITLE     = 'Stay Informed With The Latest From Singer'
const BUTTON_LABEL = "Let’s Get Started"

/** يقسم النص لكلمات داخل span قابلة للأنيميشن (opacity + blur فقط) */
function renderWords(text: string) {
  return text.split(' ').map((word, i) => (
    <span
      key={i}
      data-cta2-word
      className="inline-block"
      style={{ willChange: 'opacity, filter' }}
    >
      {word}
      {' '}
    </span>
  ))
}

export function Cta2Section() {
  const root = useRef<HTMLElement>(null)
  const img  = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      const words = q('[data-cta2-word]')
      const form  = q('[data-cta2-reveal]')

      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(form,  { opacity: 0, y: 18, filter: 'blur(8px)' })

      if (reduced) {
        gsap.set(words, { opacity: 1, filter: 'blur(0px)' })
        gsap.set(form,  { opacity: 1, y: 0, filter: 'blur(0px)' })
        return
      }

      // ── ظهور النص: كلمة كلمة من اليسار + بلور يتلاشى — مربوط بالتمرير فينعكس ──
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 50%', end: 'top 10%', scrub: 1 },
      })
      tl.to(words, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power2.out', stagger: 0.04,
      })
      tl.to(form, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.7, ease: 'power2.out', stagger: 0.12,
      }, '-=0.3')

      // ── بارالاكس الخلفية عند التمرير (بطيء وناعم) ──
      const bg = img.current
      if (bg) {
        gsap.fromTo(
          bg,
          { yPercent: -8 },
          {
            yPercent: 8, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        )

        // ── حركة بسيطة تتبع الماوس (أجهزة المؤشّر فقط) ──
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const xTo = gsap.quickTo(bg, 'x', { duration: 1, ease: 'power3' })
          const yTo = gsap.quickTo(bg, 'y', { duration: 1, ease: 'power3' })

          const onMove = (e: MouseEvent) => {
            const r = el.getBoundingClientRect()
            const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2   // -1..1
            const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2
            xTo(nx * 14)
            yTo(ny * 12)
          }

          el.addEventListener('mousemove', onMove)
          return () => {
            el.removeEventListener('mousemove', onMove)
          }
        }
      }

    },
    { scope: root },
  )

  return (
    <section
      id="cta-2"
      ref={root}
      className="w-full"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding: 'clamp(3.5rem, 7vw, 7rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{ height: 'clamp(460px, 60vh, 680px)' }}
      >
      {/* ── الخلفية (أكبر قليلًا لإتاحة مساحة للبارالاكس) ── */}
      <img
        ref={img}
        src={IMG}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ transform: 'scale(1.18)', willChange: 'transform' }}
        loading="lazy"
        decoding="async"
      />

      {/* ── طبقة التعتيم ── */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(20, 16, 12, 0.46)' }}
        aria-hidden
      />

      {/* ── المحتوى ── */}
      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{ padding: '0 1.5rem', width: '100%', maxWidth: '760px' }}
      >
        {/* العنوان */}
        <h2
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(2rem, 4.2vw, 3.6rem)',
            fontWeight:    500,
            lineHeight:    1.08,
            letterSpacing: '0.01em',
            textTransform: 'uppercase',
            color:         WHITE,
            margin:        0,
          }}
        >
          <span className="block">{renderWords(HEADING_L1)}</span>
          <span className="block">{renderWords(HEADING_L2)}</span>
        </h2>

        {/* العنوان الفرعي */}
        <p
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.95rem, 1.3vw, 1.2rem)',
            fontWeight: 500,
            color:      WHITE,
            margin:     'clamp(0.9rem, 1.6vw, 1.3rem) 0 0',
          }}
        >
          {renderWords(SUBTITLE)}
        </p>

        {/* النموذج */}
        <form
          data-cta2-reveal
          className="w-full"
          style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-col sm:flex-row" style={{ gap: '0' }}>
            <input
              type="email"
              required
              placeholder="YOUR EMAIL*"
              className="flex-1 min-w-0 outline-none"
              style={{
                background:     'rgba(255,255,255,0.06)',
                border:         `1px solid rgba(255,255,255,0.55)`,
                color:          WHITE,
                fontFamily:     FONT,
                fontSize:       'clamp(0.78rem, 0.95vw, 0.9rem)',
                fontWeight:     500,
                letterSpacing:  '0.04em',
                padding:        '1.1rem 1.4rem',
              }}
            />
            <button
              type="submit"
              className="transition-colors duration-300 hover:bg-transparent hover:text-white"
              style={{
                background:    WHITE,
                color:         '#1A1A1A',
                border:        `1px solid ${WHITE}`,
                fontFamily:    FONT,
                fontSize:      'clamp(0.72rem, 0.9vw, 0.82rem)',
                fontWeight:    500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding:       '1.1rem 2rem',
                whiteSpace:    'nowrap',
                cursor:        'pointer',
              }}
            >
              {BUTTON_LABEL}
            </button>
          </div>

          {/* الموافقة */}
          <label
            className="flex items-start text-left"
            style={{ gap: '0.6rem', marginTop: 'clamp(1rem, 1.8vw, 1.3rem)', cursor: 'pointer' }}
          >
            <input
              type="checkbox"
              required
              className="shrink-0"
              style={{ width: '16px', height: '16px', marginTop: '0.15em', accentColor: '#ffffff' }}
            />
            <span style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.72rem, 0.9vw, 0.82rem)',
              fontWeight: 500,
              lineHeight: 1.5,
              color:      WHITE,
            }}>
              I agree to the collection and processing of my personal data as described in the{' '}
              <a href="#privacy" style={{ textDecoration: 'underline' }}>privacy policy.</a>
            </span>
          </label>
        </form>
      </div>
      </div>
    </section>
  )
}
