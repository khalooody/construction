import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/** Split text into per-word blur-reveal spans (FAQ-style). A normal space sits
 *  between spans so the paragraph still wraps naturally. `title` words animate
 *  with the image slide; the rest scrub with scroll. */
function Words({ text, title = false }: { text: string; title?: boolean }) {
  const parts = text.split(' ')
  const attr = title ? { 'data-credit-title-word': '' } : { 'data-credit-word': '' }
  return (
    <>
      {parts.map((w, i) => (
        <Fragment key={i}>
          <span {...attr} className="inline-block" style={{ willChange: 'opacity, filter, transform' }}>{w}</span>
          {i < parts.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  )
}

/*
 * Figma node 6:38 — Credit Section (1440 × 1024)
 * md–lg: percentage columns + capped 1440px; text column widened vs Figma for copy measure.
 * xl+: 600px image; middle gutter 155px (Figma ~10.76% of 1440) between image and copy.
 */

const CREDIT_IMG = '/credit-watch.png'
const INK          = '#0a0a0a'

export function CreditSection() {
  const root      = useRef<HTMLElement>(null)
  const innerRef  = useRef<HTMLDivElement>(null)
  const imgRef    = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q  = gsap.utils.selector(el)
      const mm = gsap.matchMedia()

      // ── Desktop: pin the block, glide the image in from the left tied to scroll,
      //    then (past the image's halfway point) reveal the title + copy. A gentle
      //    vertical parallax runs inside the frame, and the image drifts to the cursor. ──
      mm.add('(min-width: 768px)', () => {
        const img = imgRef.current

        // Oversized image baseline: sits slightly high so parallax travel never exposes edges.
        if (img) gsap.set(img, { yPercent: -6 })

        // ── Entrance: image frame slides in from the left as the section
        //    scrolls into view — starts the moment the section's bottom edge
        //    enters the viewport, completes right when the section pins. ──
        gsap.fromTo(
          q('[data-credit-image]'),
          { x: '-110vw', autoAlpha: 0 },
          {
            x: '0vw', autoAlpha: 1, ease: 'power2.out',
            scrollTrigger: {
              trigger: innerRef.current,
              start: 'top bottom',   // section enters the viewport
              end:   'top top',      // section reaches the top → pin kicks in
              scrub: 1,
            },
          },
        )

        // ── Pinned phase: section locks in place while text reveals word-by-word.
        //    Image is already fully in at this point; only text + parallax animate. ──
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: innerRef.current,
            start: 'top top',
            end:   '+=160%',
            pin:   true,
            scrub: 1,
          },
        })

        // Title reveals first (image is already present from the entrance above).
        tl.from(q('[data-credit-title-word]'), { autoAlpha: 0, x: -16, duration: 0.7, stagger: 0.03 }, 0)
          // Body copy after ~50% of the scroll distance.
          .from(q('[data-credit-word]'),       { autoAlpha: 0, x: -14, filter: 'blur(10px)', duration: 0.8, stagger: 0.02 }, 0.5)
          .from(q('[data-credit-cta]'),        { autoAlpha: 0, y: 18, duration: 0.5 }, '>-0.1')

        // Vertical parallax inside the frame across the entire pinned scroll.
        if (img) tl.to(img, { yPercent: 6, ease: 'none', duration: tl.duration() }, 0)

        // ── Cursor drift: the framed image drifts gently toward the cursor. ──
        if (!img) return
        const xTo = gsap.quickTo(img, 'x', { duration: 0.6, ease: 'power3.out' })
        const yTo = gsap.quickTo(img, 'y', { duration: 0.6, ease: 'power3.out' })
        const onMove = (e: MouseEvent) => {
          const r  = el.getBoundingClientRect()
          const nx = (e.clientX - r.left) / r.width  - 0.5   // -0.5 … 0.5
          const ny = (e.clientY - r.top)  / r.height - 0.5
          xTo(nx * 16)   // ±8 px
          yTo(ny * 16)
        }
        el.addEventListener('mousemove', onMove)
        return () => el.removeEventListener('mousemove', onMove)
      })

      // ── Mobile: no pin — simple scrubbed reveal keyed to the title. ──
      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: q('[data-credit-title]')[0] ?? el,
            start: 'top 85%',
            end:   'top 35%',
            scrub: true,
          },
        })
        tl.from(q('[data-credit-title-word]'), { opacity: 0, x: -14, duration: 0.8, stagger: 0.03 }, 0)
          .from(q('[data-credit-word]'),       { opacity: 0, x: -14, filter: 'blur(10px)', duration: 0.8, stagger: 0.02 }, 0.2)
          .from(q('[data-credit-cta]'),        { opacity: 0, y: 16, duration: 0.5 }, '>-0.2')
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="credit"
      ref={root}
      className="light-section relative mt-0 w-full overflow-hidden pb-0 pt-0 md:mt-[100px] md:py-[250px] xl:mt-[100px] xl:py-0"
      style={{ backgroundColor: 'var(--color-bg-body)', color: INK }}
    >
      {/*
       * Inner container: capped at 1440px, centred.
       * `relative` so the absolute image is pinned to THIS box,
       * not the full-bleed section.
       */}
      <div
        ref={innerRef}
        className="
          relative mx-auto w-full
          md:max-w-[1440px]
          xl:max-w-[1554px]
          md:min-h-[min(100vh,1024px)]
          xl:min-h-[100svh]
        "
      >
        {/* ── Desktop image — md–lg: % · xl+: 600× full viewport height ── */}
        <div
          data-credit-image
          className="
            absolute z-0 hidden overflow-hidden md:block
            md:inset-y-0 md:left-[16.11%] md:w-[36.88%]
            xl:inset-y-auto xl:top-0 xl:left-[232px] xl:w-[600px] xl:h-[100svh] xl:max-h-[100svh]
          "
          style={{ willChange: 'transform' }}
        >
          {/* Oversized vs its frame so the vertical parallax + cursor drift never expose the edges. */}
          <img
            ref={imgRef}
            data-credit-img
            src={CREDIT_IMG}
            alt="Master watchmaker presenting a luxury chronograph"
            className="absolute object-cover object-center"
            style={{ top: '-12%', left: '-4%', width: '108%', height: '124%', willChange: 'transform' }}
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* ── Mobile image — 18px inset · 10px radius (hidden md+) ── */}
        <div className="p-[18px] md:hidden">
          <div className="relative w-full overflow-hidden rounded-[10px] aspect-[531/780]">
            <img
              src={CREDIT_IMG}
              alt="Master watchmaker presenting a luxury chronograph"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/*
         * Grid: defines the height of the inner box and positions the
         * content column. Image column slot is empty on desktop (the
         * absolute image sits behind it).
         */}
        <div
          className="
            relative z-10
            grid grid-cols-1
            px-6 py-16 gap-10
            md:grid-cols-[16.11%_36.88%_11.25%_28.25%_7.51%]
            xl:grid-cols-[232px_600px_155px_520px_47px]
            md:gap-0 md:px-0 md:py-0
            md:min-h-[min(100vh,1024px)]
            xl:min-h-[100svh]
            xl:py-16
          "
        >
          {/* col 1 — left gutter */}
          <div className="hidden md:block" aria-hidden />

          {/* col 2 — placeholder so the image column occupies grid space */}
          <div className="hidden md:block" aria-hidden />

          {/* col 3 — gap */}
          <div className="hidden md:block" aria-hidden />

          {/* col 4 — content */}
          <div
            data-credit-content
            className="md:flex md:flex-col md:justify-center xl:py-8"
          >
            <h2
              data-credit-title
              className="font-[family-name:var(--font-sans)] font-thin uppercase text-[32px] leading-snug"
              style={{
                letterSpacing: '0.02em',
                color:         INK,
              }}
            >
              <Words text="A legacy of excellence spanning" title />
              <br />
              <Words text="over four decades" title />
            </h2>

            <p
              className="mt-8 max-w-none text-pretty"
              style={{
                fontSize:   'clamp(0.9rem, 1.05vw, 1.0625rem)',
                lineHeight: 1.75,
                color:      'rgba(10, 10, 10, 0.75)',
              }}
            >
              <Words text="Trusted by Generations. Celebrated by Masters. We are the premier destination for serious horologists and collectors alike." />
            </p>

            <p
              className="mt-6 max-w-none text-pretty"
              style={{
                fontSize:   'clamp(0.9rem, 1.05vw, 1.0625rem)',
                lineHeight: 1.75,
                color:      'rgba(10, 10, 10, 0.75)',
              }}
            >
              <Words text="Boasting a 5-star concierge service and featured in GQ, Watch Time Magazine, and The Robb Report. Every timepiece we offer is a testament to uncompromising quality and authentic heritage." />
            </p>

            <a
              href="#featured"
              data-credit-cta
              className="btn-lux btn-lux--ghost mt-10 inline-flex w-fit items-center gap-4 border px-5 py-3"
              style={{
                fontSize:      'clamp(0.7rem, 0.85vw, 0.8rem)',
                letterSpacing: '0.18em',
                fontWeight:    500,
                borderColor:   'rgba(10, 10, 10, 0.45)',
                color:         INK,
              }}
            >
              <span className="uppercase">Explore the Collection</span>
              <span className="btn-lux__nudge shrink-0" aria-hidden>
                <svg
                  width="14" height="14" viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon points="2,1 13,7 2,13" fill="currentColor" />
                </svg>
              </span>
            </a>
          </div>

          {/* col 5 — right gutter */}
          <div className="hidden md:block" aria-hidden />
        </div>
      </div>
    </section>
  )
}
