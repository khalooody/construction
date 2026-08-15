import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

type ScrollRevealProps = {
  id?: string
  children: ReactNode
  className?: string
  /**
   * When true, the reveal is tied to scroll position via `scrub: 1` — elements
   * fade/blur in as you scroll down and reverse back out when you scroll up.
   * When false (default), plays once and stays visible.
   */
  scrub?: boolean
}

export function ScrollReveal({ id, children, className = '', scrub = false }: ScrollRevealProps) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const targets = el.querySelectorAll<HTMLElement>('[data-reveal]')
      if (!targets.length) return

      if (scrub) {
        gsap.from(targets, {
          opacity: 0,
          y: 32,
          filter: 'blur(12px)',
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'top 38%',
            scrub: 1,
          },
        })
      } else {
        gsap.from(targets, {
          opacity: 0,
          y: 36,
          filter: 'blur(14px)',
          duration: 0.95,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      }
    },
    { scope: root },
  )

  return (
    <section id={id} ref={root} className={className}>
      {children}
    </section>
  )
}
