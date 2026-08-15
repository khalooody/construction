import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FONT } from '@/lib/fonts'
import { useGoldHover } from '@/lib/useGoldHover'
import { useHashNavigate } from '@/lib/links'
import { useT } from '@/lib/i18n'

/**
 * Cta1Section — نداء فعل بخلفية صورة كاملة (Find You.)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن داكن قابل لإعادة الاستخدام:
 *  • خلفية صورة كاملة + طبقة تعتيم + عنوان وسط + زر.
 *  • النص يظهر كلمةً كلمة من اليسار مع بلور يتلاشى (مثل سكشن FAQ).
 *  • الخلفية: بارالاكس بطيء عند التمرير + حركة بسيطة تتبع الماوس.
 *
 * الصورة: public/cta-legacy-bg.png
 * لإعادة الاستخدام لاحقًا: عدّل HEADING_* / BUTTON / IMG فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const WHITE  = '#ffffff'
const MUTED  = '#d8d8d8'
const YELLOW = '#F4C20D'

const IMG = '/cta-bacground.webp'

type Cta1Props = {
  heading?:     string
  headingB?:    string
  body?:        string
  buttonLabel?: string
  buttonHref?:  string
}

/** يقسم النص لكلمات داخل span قابلة للأنيميشن (opacity + blur فقط) */
function renderWords(text: string, color: string, wordGap = '0em') {
  return text.split(' ').map((word, i) => (
    <span
      key={i}
      data-cta1-word
      className="inline-block"
      style={{ color, willChange: 'opacity, filter', marginInlineEnd: wordGap }}
    >
      {word}
      {' '}
    </span>
  ))
}

export function Cta1Section({
  heading,
  headingB    = '',
  body,
  buttonLabel,
  buttonHref  = '#contact',
}: Cta1Props = {}) {
  const root = useRef<HTMLElement>(null)
  const img  = useRef<HTMLImageElement>(null)
  const resolveHashLink = useHashNavigate()
  const t = useT()

  heading     = heading     ?? t('أخبرونا عن مشروعكم القادم', 'Tell us about your next project')
  body        = body        ?? t('سواء كنتم جهة حكومية تُعدّ مناقصة، أو مشروع رؤية 2030 يحتاج بنية تحتية ضخمة – فريقنا جاهز لتقديم العرض الفني الكامل.', 'Whether you are a government entity preparing a tender or a Vision 2030 project needing major infrastructure — our team is ready to deliver the full technical proposal.')
  buttonLabel = buttonLabel ?? t('تواصل معنا', 'Contact us')

  // Button is already gold — white panel slides in from right on hover
  const {
    btnRef:       ctaBtnRef,
    fillRef:      ctaFillRef,
    onMouseEnter: onCtaEnter,
    onMouseLeave: onCtaLeave,
  } = useGoldHover({ mode: 'slide-right', fillColor: '#ffffff' })

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      const words = q('[data-cta1-word]')
      const btn   = q('[data-cta1-btn]')

      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(btn,   { opacity: 0, y: 18, filter: 'blur(8px)' })

      if (reduced) {
        gsap.set(words, { opacity: 1, filter: 'blur(0px)' })
        gsap.set(btn,   { opacity: 1, y: 0, filter: 'blur(0px)' })
        return
      }

      // ── ظهور النص: كلمة كلمة من اليسار + بلور يتلاشى — مربوط بالتمرير فينعكس ──
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'center 60%', scrub: 1 },
      })
      tl.to(words, {
        opacity: 1, filter: 'blur(0px)',
        duration: 0.9, ease: 'power2.out', stagger: 0.04,
      })
      tl.to(btn, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.7, ease: 'power2.out',
      }, '-=0.3')

      // ── بارالاكس الخلفية عند التمرير (بطيء وناعم) ──
      const bg = img.current
      if (bg) {
        gsap.fromTo(
          bg,
          { yPercent: -6 },
          {
            yPercent: 6, ease: 'none',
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
      id="cta-1"
      ref={root}
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ height: 'clamp(420px, 56vh, 640px)' }}
    >
      {/* ── الخلفية (أكبر قليلًا لإتاحة مساحة للبارالاكس) ── */}
      <img
        ref={img}
        src={IMG}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '50% 12%', transform: 'scale(1.18)', willChange: 'transform' }}
        loading="lazy"
        decoding="async"
      />

      {/* ── طبقة التعتيم ── */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(20, 16, 12, 0.62)' }}
        aria-hidden
      />

      {/* ── المحتوى ── */}
      <div className="relative z-10 flex flex-col items-center text-center" style={{ padding: '0 1.5rem', maxWidth: '1200px', width: '100%' }}>
        <h2
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(1.6rem, 3.4vw, 3rem)',
            fontWeight:    500,
            lineHeight:    1.15,
            letterSpacing: '-0.01em',
            margin:        0,
            maxWidth:      '100%',
          }}
        >
          {renderWords(heading, WHITE, '0.20em')}
          {headingB && renderWords(headingB, MUTED, '0.20em')}
        </h2>

        <p
          data-cta1-btn
          style={{
            fontFamily: FONT,
            fontSize:   'clamp(0.92rem, 1.2vw, 1.1rem)',
            fontWeight: 400,
            lineHeight: 1.9,
            color:      WHITE,
            margin:     'clamp(1.2rem, 2vw, 1.8rem) 0 0',
            maxWidth:   '100%',
          }}
        >
          {body}
        </p>

        <a
          ref={ctaBtnRef}
          data-cta1-btn
          href={buttonHref}
          onClick={(e) => { const h = resolveHashLink(buttonHref); if (h) { e.preventDefault(); h() } }}
          className="relative inline-flex items-center overflow-hidden"
          style={{
            marginTop:  'clamp(1.6rem, 3vw, 2.4rem)',
            padding:    '0.95rem 2.2rem',
            background: YELLOW,
            color:      '#1A1A1A',
            border:     `1px solid ${YELLOW}`,
            fontFamily: FONT,
            fontSize:   'clamp(0.85rem, 1vw, 0.95rem)',
            fontWeight: 500,
          }}
          onMouseEnter={onCtaEnter}
          onMouseLeave={onCtaLeave}
        >
          <span ref={ctaFillRef} aria-hidden className="pointer-events-none absolute inset-0" />
          <span className="relative z-10">{buttonLabel}</span>
        </a>
      </div>
    </section>
  )
}
