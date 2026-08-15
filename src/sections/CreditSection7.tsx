import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FONT } from '@/lib/fonts'
import { useT } from '@/lib/i18n'

const YELLOW = 'var(--color-brand-yellow)'
const INK    = '#1A1A1A'

type Stat = {
  value:   string
  count?:  number
  prefix?: string
  suffix?: string
  label:   string
}

export function CreditSection7() {
  const t = useT()
  const STATS: Stat[] = [
    { value: '+15',   count: 15,  prefix: '+',              label: t('عامًا من الخبرة في السعودية', 'years of experience in Saudi Arabia') },
    { value: '420',   count: 420,                           label: t('كم من الطرق السريعة المنفذة', 'km of highways delivered') },
    { value: '12',    count: 12,                            label: t('جسراً خرسانياً منجزاً', 'concrete bridges completed') },
    { value: '+650M', count: 650, prefix: '+', suffix: 'M', label: t('ريال قيمة أعمال منجزة', 'SAR value of work delivered') },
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

      const cells = q('[data-c7-cell]')

      if (reduced) {
        gsap.set(cells, { opacity: 1, y: 0, filter: 'blur(0px)' })
        return
      }

      // ظهور/اختفاء مرتبط بالتمرير — ينعكس عند الرجوع للأعلى.
      gsap.fromTo(
        cells,
        { opacity: 0, y: 28, filter: 'blur(12px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)',
          ease: 'power2.out', stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 45%', scrub: 1 },
        },
      )

      // العدّ يتبع التمرير صعوداً وهبوطاً.
      q('[data-c7-num]').forEach((node) => {
        const target = Number((node as HTMLElement).dataset.count || 0)
        if (!target) return
        const prefix = (node as HTMLElement).dataset.prefix || ''
        const suffix = (node as HTMLElement).dataset.suffix || ''
        const obj = { n: 0 }
        gsap.to(obj, {
          n: target, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 50%', scrub: 1 },
          onUpdate: () => { (node as HTMLElement).textContent = `${prefix}${Math.round(obj.n)}${suffix}` },
        })
      })

    },
    { scope: root },
  )

  return (
    <section
      id="credit-section-7"
      ref={root}
      className="w-full flex items-center min-h-[100svh] md:block md:min-h-0"
      style={{
        background: YELLOW,
        padding:    'calc(clamp(3rem, 6vw, 5.5rem) + 40px) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div
        className="mx-auto grid text-center w-full grid-cols-1 [grid-template-columns:1fr] md:[grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]"
        style={{
          maxWidth:            '1200px',
          gap:                 'clamp(3rem, 9vw, 3rem)',
          lineHeight:          isMobile ? 4.55 : undefined,
        }}
      >
        {STATS.map((s, i) => (
          <div key={i} data-c7-cell className="flex flex-col items-center">
            <span
              data-c7-num
              data-count={s.count ?? ''}
              data-prefix={s.prefix ?? ''}
              data-suffix={s.suffix ?? ''}
              style={{
                fontFamily:    FONT,
                fontSize:      isMobile ? '4.42rem' : 'clamp(3.4rem, 5vw, 4.2rem)',
                fontWeight:    500,
                lineHeight:    1,
                letterSpacing: '-0.02em',
                color:         INK,
              }}
            >
              {s.value}
            </span>
            <span
              style={{
                fontFamily: FONT,
                fontSize:   isMobile ? '1.43rem' : 'clamp(1.1rem, 1.1vw, 1.05rem)',
                fontWeight: 500,
                color:      INK,
                marginTop:  '1.1rem',
              }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
