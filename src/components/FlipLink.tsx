import { Fragment, useRef, useLayoutEffect, type CSSProperties } from 'react'
import { gsap } from '@/lib/register-gsap'

/**
 * Navbar-style hover roll: each word rolls up and out while a coloured
 * duplicate rolls in from below, with a slight skew and a per-word stagger.
 * Splits by WORD (not character) so Arabic glyph shaping and spacing are preserved.
 */
type Props = {
  label: string
  href?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
  className?: string
  style?: CSSProperties
  /** Colour of the duplicate layer that rolls in on hover. */
  rollColor?: string
}

export function FlipLink({ label, href = '#', onClick, className, style, rollColor = '#C47B3A' }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const tl  = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ca = el.querySelectorAll('[data-ca]')
    const cb = el.querySelectorAll('[data-cb]')

    gsap.set(ca, { yPercent: 0, skewX: 0 })
    gsap.set(cb, { yPercent: 115, skewX: 0 })

    const t = gsap.timeline({ paused: true })
    t.to(ca, { yPercent: -115, skewX: -3, duration: 0.28, stagger: { amount: 0.08 }, ease: 'power3.inOut' }, 0)
     .to(cb, { yPercent: 0,    skewX:  0, duration: 0.28, stagger: { amount: 0.08 }, ease: 'power3.inOut' }, 0)
    tl.current = t

    return () => { t.kill(); tl.current = null }
  }, [label])

  const onEnter = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    tl.current?.play()
  }

  const onLeave = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    tl.current?.reverse()
  }

  const words = label.split(' ')

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      className={className}
      style={{ ...style, cursor: 'pointer', textDecoration: 'none' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          <span style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', verticalAlign: 'bottom' }}>
            <span data-ca style={{ display: 'block', willChange: 'transform' }}>{word}</span>
            <span
              data-cb
              style={{ display: 'block', position: 'absolute', top: 0, left: 0, color: rollColor, willChange: 'transform' }}
            >{word}</span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </a>
  )
}
