import type { CSSProperties } from 'react'
import { useState } from 'react'

/**
 * BrandLogo — درع الوطن للمقاولات
 * ─────────────────────────────────────────────────────────────────────
 * Renders the construction brand logo. Variants:
 *   • 'white'   — white horizontal wordmark (dark backgrounds: hero navbar)
 *   • 'black'   — black horizontal wordmark (light sections / footer-on-white)
 *   • 'stacked' — black vertical lockup, mark above wordmark (preloader)
 *   • 'icon'    — shield mark only (compact / mobile)
 *
 * Wired to user-provided files in /public.
 * If a file is missing it falls back to an inline SVG mark + Arabic
 * wordmark (themed via currentColor) so the page always renders.
 * ─────────────────────────────────────────────────────────────────────
 */

type Variant = 'white' | 'black' | 'stacked' | 'icon'

type BrandLogoProps = {
  variant?: Variant
  className?: string
  style?: CSSProperties
}

const FILES: Record<Variant, string> = {
  white:   '/white logo.webp',
  black:   '/Black logo.webp',
  stacked: '/Black logo V1.webp',
  icon:    '/Logo Icon.webp',
}

/** Inline building/crane mark — inherits color via currentColor. */
function CraneMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden className={className} style={style}>
      {/* building bars */}
      <rect x="2"  y="30" width="7"  height="16" />
      <rect x="12" y="22" width="7"  height="24" />
      <rect x="22" y="12" width="9"  height="34" />
      {/* crane mast + jib */}
      <rect x="34" y="6"  width="3"  height="40" />
      <path d="M34 6 L60 14 L60 18 L34 10 Z" />
      {/* hook line */}
      <rect x="44" y="14" width="1.6" height="9" />
      <rect x="42.5" y="22" width="4.6" height="4.6" />
      {/* ground line */}
      <rect x="0" y="46" width="64" height="2" />
    </svg>
  )
}

export function BrandLogo({ variant = 'white', className, style }: BrandLogoProps) {
  const [failed, setFailed] = useState(false)

  // Fallback: inline mark (+ wordmark unless icon-only). Color follows currentColor;
  // callers set color via className (e.g. text-white) or style.
  if (failed) {
    if (variant === 'icon') {
      return <CraneMark className={className} style={{ height: '100%', width: 'auto', ...style }} />
    }
    return (
      <span
        className={className}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5em',
          fontFamily: "'Tajawal', system-ui, sans-serif",
          fontWeight: 500, whiteSpace: 'nowrap', lineHeight: 1,
          color: variant === 'black' ? '#1A1A1A' : '#ffffff',
          ...style,
        }}
      >
        <span style={{ fontSize: '1.15em' }}>درع الوطن للمقاولات</span>
        <CraneMark style={{ height: '1.4em', width: 'auto' }} />
      </span>
    )
  }

  return (
    <img
      src={FILES[variant]}
      alt="درع الوطن للمقاولات"
      className={className}
      style={style}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
