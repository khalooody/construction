import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * OurTeam2Section — "Our Team" (فاتح، عنوان كبير + 4 بطاقات)
 * ═══════════════════════════════════════════════════════════════════
 * سكشن فاتح قابل لإعادة الاستخدام:
 *  • تسمية + عنوان وصفي كبير + صفّ من 4 بطاقات (صورة، ثم اسم ومسمّى أسفلها).
 *  • الحركة: كل عنصر يظهر من اليسار مع بلور (blur) يتلاشى — ببطء وسلاسة
 *    وأناقة عند التمرير، مرّة واحدة.
 *
 * يستخدم نفس صورة our-team-1: public/team-khalid.png
 * لإعادة الاستخدام لاحقًا: عدّل النصوص + مصفوفة MEMBERS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const INK   = '#1A1A1A'
const MUTED = '#8a8a8a'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

const LABEL   = 'OUR TEAM'
const HEADING = 'We’ve assembled a team of experts to bring you the tools, templates, and support you need to find your way home.'

type Member = {
  id:   string
  name: string
  role: string
  img:  string
}

const MEMBER_IMG = '/team-khalid.webp'   // نفس صورة our-team-1

const MEMBERS: Member[] = [
  { id: 'm1', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm2', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm3', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm4', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
]

export function OurTeam2Section() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)
      const targets = q('[data-team2-reveal]')

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(targets, { opacity: 1, x: 0, filter: 'blur(0px)' })
        return
      }

      // الظهور: من اليسار + خروج البلور — مربوط بالتمرير، يعكس عند الرجوع للأعلى
      gsap.from(targets, {
        opacity:  0,
        x:        -48,
        filter:   'blur(16px)',
        duration: 1.4,
        ease:     'power3.out',
        stagger:  0.16,
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: 1 },
      })

    },
    { scope: root },
  )

  return (
    <section
      id="our-team-2"
      ref={root}
      className="light-section w-full"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Label ── */}
      <p
        data-team2-reveal
        style={{
          fontFamily:    FONT,
          fontSize:      'clamp(0.7rem, 0.85vw, 0.8rem)',
          fontWeight:    500,
          letterSpacing: '0.12em',
          color:         INK,
          textTransform: 'uppercase',
          margin:        '0 0 clamp(1.4rem, 3vw, 2.4rem)',
        }}
      >
        {LABEL}
      </p>

      {/* ── Heading ── */}
      <h2
        data-team2-reveal
        style={{
          fontFamily:    FONT,
          fontSize:      'clamp(1.7rem, 3.2vw, 3.1rem)',
          fontWeight:    500,
          lineHeight:    1.18,
          letterSpacing: '-0.015em',
          color:         INK,
          maxWidth:      '100%',
          margin:        '0 0 clamp(2.5rem, 5vw, 4.5rem)',
        }}
      >
        {HEADING}
      </h2>

      {/* ── Member cards ── */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        style={{ gap: 'clamp(1.4rem, 2.5vw, 2.2rem)' }}
      >
        {MEMBERS.map((m) => (
          <article key={m.id} data-team2-reveal className="flex flex-col">
            {/* Rounded portrait */}
            <div
              className="relative w-full overflow-hidden rounded-[12px]"
              style={{ aspectRatio: '1 / 1' }}
            >
              <img
                src={m.img}
                alt={m.name}
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Name */}
            <h3 style={{
              fontFamily:    FONT,
              fontSize:      'clamp(1.1rem, 1.5vw, 1.5rem)',
              fontWeight:    500,
              color:         INK,
              margin:        'clamp(1rem, 1.6vw, 1.3rem) 0 0',
            }}>
              {m.name}
            </h3>

            {/* Role */}
            <p style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.78rem, 0.9vw, 0.88rem)',
              fontWeight: 500,
              color:      MUTED,
              margin:     '0.4rem 0 0',
            }}>
              {m.role}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
