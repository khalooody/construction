import { useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FONT } from '@/lib/fonts'
import { useT } from '@/lib/i18n'

/**
 * CreditSection8 — شريط الاعتمادات والشهادات (خلفية صفراء)
 * ─────────────────────────────────────────────────────────────────────
 * شريط عرضي بخلفية صفراء + نص داكن. أربع شهادات: أيقونة + وصف.
 * تظهر بصعود متدرّج عند دخول السكشن.
 *
 * قابل لإعادة الاستخدام: عدّل مصفوفة CERTS فقط.
 * ─────────────────────────────────────────────────────────────────────
 */

const YELLOW = 'var(--color-brand-yellow)'
const INK    = '#1A1A1A'

type IconProps = { size?: number }

function ShieldIcon({ size = 40 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={INK} aria-hidden>
      <path d="M12 1L3 5v6c0 5.05 3.41 9.76 9 11 5.59-1.24 9-5.95 9-11V5l-9-4z" />
    </svg>
  )
}
function TrophyIcon({ size = 40 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={INK} aria-hidden>
      <path d="M18 2H6v2H2v3a4 4 0 004 4 6 6 0 005 3.91V18H8v2h8v-2h-3v-3.09A6 6 0 0018 11a4 4 0 004-4V4h-4V2zM6 9a2 2 0 01-2-2V6h2v3zm14-2a2 2 0 01-2 2V6h2v1z" />
    </svg>
  )
}
function RosetteIcon({ size = 40 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={INK} aria-hidden>
      <path d="M12 1a6 6 0 016 6c0 2.4-1.41 4.46-3.45 5.42L16 23l-4-2.5L8 23l1.45-10.58A6 6 0 0112 1zm0 2a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  )
}
/** علامة الهيئة السعودية للمقاولين — شعار SCA */
function ScaMark({ size = 40 }: IconProps) {
  return (
    <img
      src="/SCA Icon.webp"
      alt="الهيئة السعودية للمقاولين"
      style={{ height: `${size}px`, width: 'auto', objectFit: 'contain', display: 'block' }}
      loading="lazy"
      decoding="async"
    />
  )
}

type Cert = { Icon: (props: IconProps) => ReactNode; label: ReactNode }

export function CreditSection8() {
  const t = useT()
  const CERTS: Cert[] = [
    { Icon: ShieldIcon,  label: t('سجل تجاري ساري حتى 2029', 'Commercial registration valid to 2029') },
    { Icon: ScaMark,     label: t('عضو الهيئة السعودية للمقاولين', 'Member of the Saudi Contractors Authority') },
    { Icon: TrophyIcon,  label: t('تصنيف مقاولين - الدرجة الأولى', 'Contractor classification — Grade One') },
    { Icon: RosetteIcon, label: <span dir="ltr">ISO 9001:2015</span> },
  ]
  const root = useRef<HTMLElement>(null)
  const [isMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  )

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const q = gsap.utils.selector(el)

      const cells = q('[data-c8-cell]')

      if (reduced) {
        gsap.set(cells, { opacity: 1, y: 0, filter: 'blur(0px)' })
        return
      }

      // ظهور/اختفاء ضبابي ناعم مرتبط بالتمرير — يعكس عند الرجوع للخلف.
      gsap.fromTo(
        cells,
        { opacity: 0, y: 28, filter: 'blur(12px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)',
          ease: 'power2.out', stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 45%', scrub: 1 },
        },
      )

    },
    { scope: root },
  )

  return (
    <section
      id="credit-section-8"
      ref={root}
      className="w-full flex items-center min-h-[100svh] md:block md:min-h-0"
      style={{
        background: YELLOW,
        padding:    'calc(clamp(2.5rem, 5vw, 4.5rem) + 40px) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="mx-auto grid items-start text-center w-full [grid-template-columns:1fr] md:[grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]"
        style={{
          maxWidth:            '1200px',
          gap:                 isMobile ? '5rem' : 'clamp(3rem, 9vw, 3rem)',
        }}
      >
        {CERTS.map((c, i) => {
          const Icon = c.Icon
          return (
            <div key={i} data-c8-cell className="flex flex-col items-center">
              <div className="flex items-center justify-center">
                <Icon size={isMobile ? 64 : 40} />
              </div>
              <span
                style={{
                  fontFamily: FONT,
                  fontSize:   isMobile ? '1.43rem' : 'clamp(1.1rem, 1.1vw, 1.05rem)',
                  fontWeight: 500,
                  color:      INK,
                  marginTop:  isMobile ? '1.6rem' : '1.2rem',
                }}
              >
                {c.label}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
