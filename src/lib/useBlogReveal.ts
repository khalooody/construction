import type { RefObject } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * Per-group scroll reveal for the blog sections — scrubbed to scroll so every
 * reveal reverses when you scroll back up. Unlike the section-wide
 * `useFeatureReveal`, each block is triggered when *it* enters the viewport, so
 * stacked posts / grid cards reveal in turn rather than all at once.
 *
 * Within the section scope:
 *   • [data-reveal] — a text block; its [data-rt-word] children slide in from
 *                     the left while de-blurring, and its [data-rt-item]
 *                     children (buttons) fade up.
 *   • [data-card]    — a single card; slides in from the left as it enters
 *                      (good for stacked rows / featured cards).
 *   • [data-cascade] — a row/grid container; its children slide in from the left
 *                      one by one (staggered) as the row enters.
 *   • [data-img-reveal] — an image frame; a directional clip-path WIPE (slide)
 *                      reveal like <RevealImage>. Set the attribute to "left"
 *                      (default) or "right" for the wipe direction. Use this on
 *                      custom parallax frames that can't be the <RevealImage>
 *                      component. Any border radius on the frame is preserved.
 *
 * Pair with <RevealText split="words"> for text and <RevealImage> for images.
 */
export function useBlogReveal(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(q('[data-rt-word], [data-rt-item], [data-card], [data-cascade] > *'), { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' })
        gsap.set(q('[data-img-reveal]'), { autoAlpha: 1, clipPath: 'none', webkitClipPath: 'none' })
        return
      }

      q('[data-reveal]').forEach((group) => {
        const words = group.querySelectorAll('[data-rt-word]')
        if (words.length) {
          gsap.from(words, {
            opacity: 0, x: -24, filter: 'blur(8px)',
            duration: 0.5, stagger: 0.02, ease: 'power2.out',
            scrollTrigger: { trigger: group, start: 'top 88%', end: 'top 45%', scrub: 1 },
          })
        }
        const items = group.querySelectorAll('[data-rt-item]')
        if (items.length) {
          gsap.from(items, {
            opacity: 0, y: 16, filter: 'blur(8px)',
            duration: 0.6, stagger: 0.06, ease: 'power2.out',
            scrollTrigger: { trigger: group, start: 'top 88%', end: 'top 52%', scrub: 1 },
          })
        }
      })

      // Single cards — each slides in from the left as it enters.
      q('[data-card]').forEach((card) => {
        gsap.from(card, {
          opacity: 0, x: -64, filter: 'blur(8px)',
          duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%', end: 'top 50%', scrub: 1 },
        })
      })

      // Cascade rows/grids — children slide in from the left one by one.
      q('[data-cascade]').forEach((row) => {
        const cards = Array.from(row.children)
        if (!cards.length) return
        gsap.from(cards, {
          opacity: 0, x: -64, filter: 'blur(8px)',
          duration: 0.6, stagger: 0.14, ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 85%', end: 'top 42%', scrub: 1 },
        })
      })

      // Image frames — directional clip-path wipe (slide) reveal, scrubbed so it
      // reverses on scroll-back. Any frame border radius is preserved.
      q('[data-img-reveal]').forEach((frame) => {
        const dir    = frame.getAttribute('data-img-reveal') === 'right' ? 'right' : 'left'
        const radius = getComputedStyle(frame).borderTopLeftRadius
        const round  = radius && radius !== '0px' ? ` round ${radius}` : ''
        const HIDDEN = dir === 'left' ? `inset(0% 100% 0% 0%${round})` : `inset(0% 0% 0% 100%${round})`
        const SHOWN  = `inset(0% 0% 0% 0%${round})`
        gsap.fromTo(
          frame,
          { autoAlpha: 0, clipPath: HIDDEN, webkitClipPath: HIDDEN },
          {
            autoAlpha: 1, clipPath: SHOWN, webkitClipPath: SHOWN, ease: 'power2.out',
            scrollTrigger: { trigger: frame, start: 'top 88%', end: 'top 45%', scrub: 1 },
          },
        )
      })
    },
    { scope: root },
  )
}
