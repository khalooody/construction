import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/register-gsap'

/** Smallest the thumb is allowed to shrink to on very long pages. */
const MIN_THUMB = 48
/** How long after the last scroll tick the bar stays visible before fading out. */
const HIDE_DELAY = 700

/**
 * Replaces the native scrollbar with a slim pill bar (light track + dark thumb)
 * and drives the page with Lenis for eased momentum scrolling.
 *
 * Lenis is run off GSAP's ticker so existing ScrollTrigger reveals stay in sync.
 * Renders nothing into the layout flow — only a fixed-position custom scrollbar.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const hideTimer = useRef<number | undefined>(undefined)
  const dragging = useRef(false)

  // Thumb geometry (px) + whether the page actually scrolls.
  const [thumb, setThumb] = useState({ height: 0, top: 0 })
  const [visible, setVisible] = useState(false)
  const [scrollable, setScrollable] = useState(false)

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const lenis = new Lenis({
      duration: 1.15,
      // ease-out expo: quick to respond, gentle settle at the end of a flick
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
    })
    lenisRef.current = lenis
    // Expose globally so overlays (e.g. the mobile nav drawer) can lock scroll.
    ;(window as Window & { __lenis?: Lenis }).__lenis = lenis

    // Recompute thumb size/position from Lenis' own scroll metrics.
    const update = ({ scroll, limit }: { scroll: number; limit: number }) => {
      const trackH = trackRef.current?.clientHeight ?? 0
      const canScroll = limit > 1 && trackH > 0
      setScrollable(canScroll)
      if (!canScroll) return

      const viewport = window.innerHeight
      const ratio = viewport / (limit + viewport)
      const height = Math.max(MIN_THUMB, trackH * ratio)
      const top = (scroll / limit) * (trackH - height)
      setThumb({ height, top })
    }

    const onScroll = (e: { scroll: number; limit: number }) => {
      update(e)
      if (dragging.current) return
      setVisible(true)
      window.clearTimeout(hideTimer.current)
      hideTimer.current = window.setTimeout(() => setVisible(false), HIDE_DELAY)
    }

    lenis.on('scroll', onScroll)

    // Sync Lenis with GSAP's ticker so ScrollTrigger updates on the same frame.
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Seed initial geometry (handles non-zero initial scroll / short pages).
    update({ scroll: lenis.scroll, limit: lenis.limit })

    const onResize = () => update({ scroll: lenis.scroll, limit: lenis.limit })
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    ro.observe(document.body)

    return () => {
      window.clearTimeout(hideTimer.current)
      window.removeEventListener('resize', onResize)
      ro.disconnect()
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
      delete (window as Window & { __lenis?: Lenis }).__lenis
    }
  }, [])

  // --- Thumb drag: jump the page to wherever the user drags the thumb. ---
  useEffect(() => {
    const lenis = lenisRef.current
    const track = trackRef.current
    if (!lenis || !track) return

    let startY = 0
    let startTop = 0

    const onMove = (e: PointerEvent) => {
      const trackH = track.clientHeight
      const maxTop = trackH - thumb.height
      if (maxTop <= 0) return
      const nextTop = Math.min(Math.max(startTop + (e.clientY - startY), 0), maxTop)
      lenis.scrollTo((nextTop / maxTop) * lenis.limit, { immediate: true })
    }

    const onUp = () => {
      dragging.current = false
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.clearTimeout(hideTimer.current)
      hideTimer.current = window.setTimeout(() => setVisible(false), HIDE_DELAY)
    }

    const onDown = (e: PointerEvent) => {
      e.preventDefault()
      dragging.current = true
      startY = e.clientY
      startTop = thumb.top
      setVisible(true)
      window.clearTimeout(hideTimer.current)
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    }

    const thumbEl = track.firstElementChild as HTMLElement | null
    thumbEl?.addEventListener('pointerdown', onDown)
    return () => thumbEl?.removeEventListener('pointerdown', onDown)
  }, [thumb.height, thumb.top])

  return (
    <div
      ref={trackRef}
      aria-hidden
      className="hidden md:block fixed right-7 top-1/2 z-[100] w-[2px] -translate-y-1/2 rounded-full transition-opacity duration-300 ease-out"
      style={{
        height: '56vh',
        opacity: scrollable && visible ? 1 : 0,
        pointerEvents: scrollable && visible ? 'auto' : 'none',
        background: 'rgba(15, 15, 15, 0.12)',
      }}
    >
      <div
        className="absolute left-0 w-full rounded-full"
        style={{
          height: thumb.height,
          transform: `translateY(${thumb.top}px)`,
          background: 'rgba(15, 15, 15, 0.9)',
          cursor: 'grab',
          touchAction: 'none',
        }}
      />
    </div>
  )
}
