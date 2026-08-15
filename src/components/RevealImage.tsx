import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Drop-in image with three behaviours:
 *  1. Directional reveal — a clip-path wipe from the left or right, scrubbed to
 *     scroll so it reverses when you scroll back up.
 *  2. Mouse parallax — the image drifts a tiny amount toward the cursor inside
 *     its frame.
 *  3. Smooth hover zoom — gentle zoom-in on hover, zoom-out on leave.
 *
 * The frame is clipped; the image is oversized so the drift/zoom never expose an
 * edge. Reveal animates the FRAME (clip-path); the drift animates the IMG
 * (GSAP transform); the hover zoom scales a separate WRAPPER via CSS — three
 * different elements, so none of them fight over a transform.
 */
type Props = {
  src: string
  alt?: string
  from?: 'left' | 'right'
  className?: string
  style?: CSSProperties
  imgClassName?: string
  /** Hover zoom factor (CSS scale on the wrapper). */
  zoom?: number
  /** Max cursor drift in px. */
  drift?: number
  /** Forwarded to the <img> — set false inside drag carousels to avoid native drag. */
  draggable?: boolean
  /** Directional clip-path "slide" reveal on scroll. Set false to keep only drift + zoom. */
  reveal?: boolean
  /**
   * transform-origin for the oversize/zoom scale. Default `center center` crops
   * the frame evenly on all sides; `center top` makes the scale grow downward
   * only — use it for portraits where the subject sits close to the top edge.
   */
  origin?: string
}

const BASE_SCALE = 1.12

export function RevealImage({
  src,
  alt = '',
  from = 'left',
  className,
  style,
  imgClassName,
  zoom = 1.08,
  drift = 10,
  draggable,
  reveal = true,
  origin,
}: Props) {
  const frame = useRef<HTMLDivElement>(null)
  const img   = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const frameEl = frame.current
      const imgEl   = img.current
      if (!frameEl || !imgEl) return

      // Oversize so parallax never reveals the frame edge.
      gsap.set(imgEl, { scale: BASE_SCALE, ...(origin ? { transformOrigin: origin } : {}) })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // 1) Directional reveal — clip-path wipe + fade, scrubbed (reversible).
      if (reveal) {
        const HIDDEN = from === 'left' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)'
        const SHOWN  = 'inset(0% 0% 0% 0%)'
        gsap.fromTo(
          frameEl,
          { autoAlpha: 0, clipPath: HIDDEN, webkitClipPath: HIDDEN },
          {
            autoAlpha: 1, clipPath: SHOWN, webkitClipPath: SHOWN, ease: 'power2.out',
            scrollTrigger: { trigger: frameEl, start: 'top 88%', end: 'top 45%', scrub: 1 },
          },
        )
      }

      // 2) Mouse parallax — drift the image toward the cursor (hover zoom is CSS).
      const xTo = gsap.quickTo(imgEl, 'x', { duration: 0.7, ease: 'power3.out' })
      const yTo = gsap.quickTo(imgEl, 'y', { duration: 0.7, ease: 'power3.out' })

      const onMove = (e: MouseEvent) => {
        const r = frameEl.getBoundingClientRect()
        xTo(((e.clientX - r.left) / r.width  - 0.5) * drift * 2)
        yTo(((e.clientY - r.top)  / r.height - 0.5) * drift * 2)
      }
      const onLeave = () => { xTo(0); yTo(0) }

      frameEl.addEventListener('mousemove', onMove)
      frameEl.addEventListener('mouseleave', onLeave)
      return () => {
        frameEl.removeEventListener('mousemove', onMove)
        frameEl.removeEventListener('mouseleave', onLeave)
      }
    },
    { scope: frame },
  )

  return (
    <div
      ref={frame}
      className={`ri-frame ${className ?? ''}`}
      style={{ overflow: 'hidden', ['--ri-zoom' as string]: zoom, ...(origin ? { ['--ri-origin' as string]: origin } : {}), ...style }}
    >
      {/* CSS scales this wrapper on hover — it never fights the GSAP transform on <img>. */}
      <div className="ri-zoom-layer">
        <img
          ref={img}
          src={src}
          alt={alt}
          draggable={draggable}
          className={imgClassName ?? 'h-full w-full object-cover object-center'}
          style={{ willChange: 'transform' }}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}
