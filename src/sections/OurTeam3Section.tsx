import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * OurTeam3Section — "The SigmaUX studio creative team" (سكشن كبير)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح كبير قابل لإعادة الاستخدام:
 *  • عنوان كبير + صورة فريق عريضة + أسماء + فقرة نصّية.
 *  • النصوص تظهر كلمةً كلمة من اليسار مع بلور (blur) يتلاشى — ببطء وأناقة.
 *  • الصورة الكبيرة: بارالاكس بطيء أثناء التمرير + بارالاكس بسيط يتبع الماوس.
 *
 * الصورة: public/ourteam.png
 * لإعادة الاستخدام لاحقًا: عدّل الثوابت بالأعلى فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK   = '#1A1A1A'
const MUTED = '#3a3a3a'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

const HEADING = 'The SigmaUX studio creative team'
const IMG     = '/ourteam.png'
const NAMES   = ['Khalid Mohammed', 'Bashar ali', 'Ahmad Nadeem']
const PARAS   = [
  'A pixel-perfect UI means nothing without a frictionless UX."',
  'We collaborate closely on every project, ensuring that research feeds into design, and design elevates strategy. No egos, no gatekeeping just pure focus on creating products people love to use.',
  'Want to build something incredible together? Let’s talk.',
]

/** يقسّم النص إلى كلمات، كل كلمة span قابل للتحريك مستقلًّا */
function renderWords(text: string, attr: string) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      <span {...{ [attr]: '' }} style={{ display: 'inline-block' }}>{word}</span>
      {' '}
    </Fragment>
  ))
}

export function OurTeam3Section() {
  const root   = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      const headWords = q('[data-team3-hw]')
      const bodyWords = q('[data-team3-bw]')

      if (reduced) {
        gsap.set([...headWords, ...bodyWords], { opacity: 1, filter: 'blur(0px)' })
        return
      }

      // العنوان: كلمة كلمة — تلاشي البلور، مربوط بالتمرير ويعكس عند الرجوع للأعلى
      gsap.from(headWords, {
        opacity: 0, filter: 'blur(10px)',
        duration: 1.0, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: q('[data-team3-heading]')[0], start: 'top 85%', end: 'top 50%', scrub: 1 },
      })

      // الأسماء + الفقرة: كلمة كلمة — تلاشي البلور، مربوط بالتمرير ويعكس عند الرجوع للأعلى
      gsap.from(bodyWords, {
        opacity: 0, filter: 'blur(10px)',
        duration: 0.9, ease: 'power3.out', stagger: 0.035,
        scrollTrigger: { trigger: q('[data-team3-text]')[0], start: 'top 88%', end: 'top 55%', scrub: 1 },
      })

      // ── بارالاكس الصورة عند التمرير (بطيء وناعم) ──
      const img = imgRef.current
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        )

        // ── بارالاكس بسيط يتبع الماوس (أجهزة المؤشّر فقط) ──
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const xTo = gsap.quickTo(img, 'x', { duration: 0.8, ease: 'power3' })
          const yTo = gsap.quickTo(img, 'y', { duration: 0.8, ease: 'power3' })

          const onMove = (e: MouseEvent) => {
            const r = el.getBoundingClientRect()
            const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2   // -1..1
            const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2
            xTo(nx * 12)
            yTo(ny * 10)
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
      id="our-team-3"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Big heading ── */}
      <h2
        data-team3-heading
        style={{
          fontFamily:    FONT,
          fontSize:      'clamp(2.4rem, 6vw, 5.5rem)',
          fontWeight:    500,
          lineHeight:    1.08,
          letterSpacing: '-0.02em',
          color:         INK,
          margin:        '0 0 clamp(2rem, 4vw, 3.5rem)',
        }}
      >
        {renderWords(HEADING, 'data-team3-hw')}
      </h2>

      {/* ── Big image — scroll + mouse parallax ── */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: '2 / 1' }}
      >
        <img
          ref={imgRef}
          src={IMG}
          alt="The SigmaUX studio creative team collaborating in the office"
          className="absolute object-cover object-center"
          style={{ left: '-5%', top: '-12%', width: '110%', height: '125%', willChange: 'transform' }}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* ── Names + body ── */}
      <div
        data-team3-text
        className="flex flex-col gap-10 md:flex-row"
        style={{
          marginTop:   'clamp(2.5rem, 5vw, 4rem)',
          paddingLeft: 'clamp(0rem, 6vw, 7rem)',
          gap:         'clamp(2.5rem, 8vw, 8rem)',
        }}
      >
        {/* Names */}
        <div className="flex flex-col" style={{ gap: '0.4rem', flex: '0 0 auto' }}>
          {NAMES.map((name) => (
            <div key={name} style={{
              fontFamily:    FONT,
              fontSize:      'clamp(1.1rem, 1.5vw, 1.5rem)',
              fontWeight:    500,
              color:         INK,
              letterSpacing: '-0.01em',
            }}>
              {renderWords(name, 'data-team3-bw')}
            </div>
          ))}
        </div>

        {/* Body paragraphs */}
        <div className="flex flex-col" style={{ gap: '1.2rem', maxWidth: '52ch' }}>
          {PARAS.map((para, i) => (
            <p key={i} style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.92rem, 1.05vw, 1.05rem)',
              fontWeight: 400,
              lineHeight: 1.6,
              color:      MUTED,
              margin:     0,
            }}>
              {renderWords(para, 'data-team3-bw')}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
