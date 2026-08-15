import type { RefObject } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/**
 * CreditSection4-style scroll reveal for a section's text, scrubbed to scroll so
 * everything reverses when scrolling back up. Targets, within the section scope:
 *   • [data-rt-char] — headings, revealed letter-by-letter
 *   • [data-rt-word] — body / labels, revealed word-by-word
 *   • [data-rt-item] — whole blocks (e.g. CTA buttons), revealed as a unit
 *
 * Pair with <RevealText> (chars/words) and `data-rt-item` on buttons.
 */
export function useFeatureReveal(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const chars = q('[data-rt-char]')
      const words = q('[data-rt-word]')
      const items = q('[data-rt-item]')

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([...chars, ...words, ...items], { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' })
        return
      }

      if (chars.length) {
        gsap.from(chars, {
          opacity: 0, x: -10, filter: 'blur(10px)',
          duration: 0.6, stagger: 0.012, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 40%', scrub: 1 },
        })
      }
      if (words.length) {
        gsap.from(words, {
          opacity: 0, x: -24, filter: 'blur(8px)',
          duration: 0.5, stagger: 0.02, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 36%', scrub: 1 },
        })
      }
      if (items.length) {
        gsap.from(items, {
          opacity: 0, y: 16, filter: 'blur(8px)',
          duration: 0.7, stagger: 0.06, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'top 40%', scrub: 1 },
        })
      }
    },
    { scope: root },
  )
}
