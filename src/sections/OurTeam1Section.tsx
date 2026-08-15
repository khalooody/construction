import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * OurTeam1Section — "Board of directors"
 * ═══════════════════════════════════════════════════════════════════
 * سكشن داكن قابل لإعادة الاستخدام:
 *  • عنوان + صفّ بطاقات أعضاء (دائرة + اسم + مسمّى + صورة مربّعة).
 *  • الحركة: كل عنصر يظهر من اليسار مع بلور (blur) يتلاشى — ببطء وسلاسة
 *    وأناقة عند التمرير، مرّة واحدة.
 *
 * ملاحظة: احفظ صورة العضو في public/team-khalid.webp (الصورة المرفقة).
 * لإعادة الاستخدام لاحقًا: عدّل العنوان + مصفوفة MEMBERS فقط.
 * ═══════════════════════════════════════════════════════════════════
 */

const BG_COLOR = '#171717'
const FONT     = "'Instrument Sans', system-ui, sans-serif"

const HEADING = 'Board of directors'

type Member = {
  id:    string
  name:  string
  role:  string
  img:   string
}

const MEMBER_IMG = '/team-khalid.webp'   // احفظ الصورة المرفقة هنا

const MEMBERS: Member[] = [
  { id: 'm1', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm2', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm3', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm4', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
  { id: 'm5', name: 'Khalid Mohammed', role: 'Founder and CEO of SigmaUX', img: MEMBER_IMG },
]

export function OurTeam1Section() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)
      const targets = q('[data-team1-reveal]')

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
      id="our-team-1"
      ref={root}
      className="w-full"
      style={{
        backgroundColor: BG_COLOR,
        color:           '#ffffff',
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      {/* ── Heading ── */}
      <h2
        data-team1-reveal
        style={{
          fontFamily:    FONT,
          fontSize:      'clamp(2rem, 3.4vw, 3rem)',
          fontWeight:    500,
          letterSpacing: '-0.01em',
          color:         '#ffffff',
          margin:        '0 0 clamp(2.5rem, 5vw, 4.5rem)',
        }}
      >
        {HEADING}
      </h2>

      {/* ── Member cards ── */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
        style={{ gap: 'clamp(1.2rem, 2vw, 1.8rem)' }}
      >
        {MEMBERS.map((m) => (
          <article key={m.id} data-team1-reveal className="flex flex-col">
            {/* Circle + name */}
            <div className="flex items-center" style={{ gap: '0.55rem' }}>
              <span
                aria-hidden
                style={{
                  flex:         '0 0 auto',
                  width:        '13px',
                  height:       '13px',
                  borderRadius: '9999px',
                  border:       '1.5px solid rgba(255,255,255,0.85)',
                }}
              />
              <h3 style={{
                fontFamily:    FONT,
                fontSize:      'clamp(1rem, 1.15vw, 1.15rem)',
                fontWeight:    500,
                color:         '#ffffff',
                margin:        0,
              }}>
                {m.name}
              </h3>
            </div>

            {/* Role */}
            <p style={{
              fontFamily: FONT,
              fontSize:   'clamp(0.82rem, 0.95vw, 0.92rem)',
              fontWeight: 400,
              color:      'rgba(255,255,255,0.62)',
              margin:     '0.25rem 0 0',
            }}>
              {m.role}
            </p>

            {/* Square portrait */}
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: '1 / 1', marginTop: 'clamp(0.8rem, 1.4vw, 1.1rem)' }}
            >
              <img
                src={m.img}
                alt={m.name}
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
