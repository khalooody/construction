import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/register-gsap'

export const GOLD = '#f4c20d'

interface Options {
  /**
   * fill-bottom — gold scaleY 0→1 from bottom (outline / ghost buttons).
   * slide-right — fill panel translateX 105%→0 from right (solid buttons).
   */
  mode?: 'fill-bottom' | 'slide-right'
  /** Color of the animated fill layer. Defaults to GOLD. */
  fillColor?: string
  /** Current border color so it can be restored on mouse-leave.
   *  Pass this to enable border-color animation. */
  borderColor?: string
  /** Current text color so it can be restored on mouse-leave.
   *  Targets the first [data-gold-label] child. Omit to skip. */
  labelColor?: string
}

/**
 * Reusable GSAP gold-fill button hook — mirrors HeroDesktop2Section's style.
 * Returns refs + event handlers to spread onto any button or anchor.
 *
 * Usage:
 *   const { btnRef, fillRef, onMouseEnter, onMouseLeave } = useGoldHover({ ... })
 *   <a ref={btnRef} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
 *      className="relative overflow-hidden ...">
 *     <span ref={fillRef} aria-hidden className="pointer-events-none absolute inset-0"
 *           style={{ background: GOLD }} />
 *     <span data-gold-label className="relative z-10">Label</span>
 *   </a>
 */
export function useGoldHover<T extends HTMLElement = HTMLAnchorElement>({
  mode = 'fill-bottom',
  fillColor = GOLD,
  borderColor,
  labelColor,
}: Options = {}) {
  const btnRef  = useRef<T>(null)
  const fillRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const fill = fillRef.current
    if (!fill) return
    if (mode === 'fill-bottom') {
      gsap.set(fill, { scaleY: 0, transformOrigin: 'bottom center', background: fillColor })
    } else {
      gsap.set(fill, { xPercent: 105, background: fillColor })
    }
  }, [mode, fillColor])

  const onMouseEnter = () => {
    const fill  = fillRef.current
    const btn   = btnRef.current as HTMLElement | null
    const label = btn?.querySelector<HTMLElement>('[data-gold-label]') ?? null
    if (!fill) return
    gsap.killTweensOf([fill, btn, label])

    if (mode === 'fill-bottom') {
      gsap.set(fill, { transformOrigin: 'bottom center' })
      gsap.to(fill, { scaleY: 1, duration: 0.45, ease: 'power3.out' })
      if (borderColor !== undefined && btn)
        gsap.to(btn, { borderColor: GOLD, duration: 0.25, ease: 'power2.out' })
      if (labelColor !== undefined && label)
        gsap.to(label, { color: '#1A1A1A', duration: 0.2, delay: 0.12, ease: 'power2.out' })
    } else {
      gsap.to(fill, { xPercent: 0, duration: 0.45, ease: 'power3.out' })
    }
  }

  const onMouseLeave = () => {
    const fill  = fillRef.current
    const btn   = btnRef.current as HTMLElement | null
    const label = btn?.querySelector<HTMLElement>('[data-gold-label]') ?? null
    if (!fill) return
    gsap.killTweensOf([fill, btn, label])

    if (mode === 'fill-bottom') {
      gsap.set(fill, { transformOrigin: 'top center' })
      gsap.to(fill, { scaleY: 0, duration: 0.38, ease: 'power3.inOut' })
      if (borderColor !== undefined && btn)
        gsap.to(btn, { borderColor: borderColor, duration: 0.3, ease: 'power2.out' })
      if (labelColor !== undefined && label)
        gsap.to(label, { color: labelColor, duration: 0.28, ease: 'power2.out' })
    } else {
      gsap.to(fill, { xPercent: 105, duration: 0.4, ease: 'power3.inOut' })
    }
  }

  return { btnRef, fillRef, onMouseEnter, onMouseLeave } as const
}
