import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/register-gsap'
import { GOLD } from '@/lib/useGoldHover'

interface Props {
  href?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  /** Border color to restore on mouse-leave. Defaults to 'rgba(17,17,17,0.35)' */
  borderColor?: string
}

/** Outline anchor with the gold-fill-from-bottom hover — same animation as HeroDesktop2. */
export function GoldOutlineBtn({
  href = '#',
  onClick,
  children,
  className = '',
  style,
  borderColor = 'rgba(17,17,17,0.35)',
}: Props) {
  const btnRef  = useRef<HTMLAnchorElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (fillRef.current) gsap.set(fillRef.current, { scaleY: 0, transformOrigin: 'bottom center' })
  }, [])

  const onEnter = () => {
    const fill = fillRef.current, btn = btnRef.current
    if (!fill || !btn) return
    gsap.killTweensOf([fill, btn])
    gsap.set(fill, { transformOrigin: 'bottom center' })
    gsap.to(fill, { scaleY: 1, duration: 0.45, ease: 'power3.out' })
    gsap.to(btn,  { borderColor: GOLD, duration: 0.25, ease: 'power2.out' })
  }

  const onLeave = () => {
    const fill = fillRef.current, btn = btnRef.current
    if (!fill || !btn) return
    gsap.killTweensOf([fill, btn])
    gsap.set(fill, { transformOrigin: 'top center' })
    gsap.to(fill, { scaleY: 0, duration: 0.38, ease: 'power3.inOut' })
    gsap.to(btn,  { borderColor: borderColor, duration: 0.3 })
  }

  return (
    <a
      ref={btnRef}
      href={href}
      onClick={onClick}
      className={`relative inline-flex items-center overflow-hidden ${className}`}
      style={style}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <span ref={fillRef} aria-hidden className="pointer-events-none absolute inset-0" style={{ background: GOLD }} />
      <span className="relative z-10">{children}</span>
    </a>
  )
}
