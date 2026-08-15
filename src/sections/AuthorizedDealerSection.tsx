import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/*
 * Authorized Dealer Of
 * ─────────────────────────────────────────────
 * Layout: section heading + 3-card row of brands.
 *   Each card = brand label (uppercase) above + tall portrait image below.
 * Mobile : single column, big portrait images.
 * Tablet : 3-up but breathy (large images per ref).
 * Laptop : 3-up sized to match other section rhythm; 10px rounded corners.
 */

const INK = '#0a0a0a'

type Dealer = {
  brand: string
  img:   string
  alt:   string
}

const DEALERS: Dealer[] = [
  { brand: 'Rolex',          img: '/dealer-rolex.png', alt: 'Rolex Submariner Date 116610LV (green)' },
  { brand: 'Olevs',          img: '/dealer-olevs.png', alt: 'Olevs chronograph diver wristwatch' },
  { brand: 'SWC Convertible',img: '/dealer-swc.png',   alt: 'Swiss Watch Company convertible skeleton movement' },
]

export function AuthorizedDealerSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const q = gsap.utils.selector(el)

      gsap.from(q('[data-dealer-heading]'), {
        opacity: 0, y: 24, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })
      gsap.from(q('[data-dealer-card]'), {
        opacity: 0, y: 32, duration: 0.9, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
        delay: 0.15,
      })

    },
    { scope: root },
  )

  return (
    <section
      id="authorized-dealer"
      ref={root}
      /*
        Vertical rhythm: 40px mobile via main gap · 100px md+.
      */
      className="
        relative w-full
        mt-0 pb-0 pt-6
        md:mt-[100px] md:py-16 md:pb-20
        xl:mt-[100px] xl:pt-16 xl:pb-0
      "
      style={{ color: INK }}
    >
      <div
        className="
          mx-auto w-full
          px-6 md:px-12 lg:px-16
          xl:pl-[48px] xl:pr-[80px]
        "
      >
        <div className="w-full">
          {/* ── Section heading ── */}
          <h2
            data-dealer-heading
            className="
              font-[family-name:var(--font-sans)] uppercase font-thin
              mb-8 md:mb-12
              text-2xl md:text-[32px] lg:text-[38px]
              xl:text-[57px]
              xl:!leading-none
            "
            style={{ letterSpacing: '0.02em', color: '#1F2937' }}
          >
            Authorized Dealer Of
          </h2>

          {/* ── Cards: 1 col mobile · 3 cols md+ ── */}
          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-3 md:gap-8
              lg:gap-10
              xl:gap-[clamp(2rem,3.5vw,4rem)]
              md:items-start
            "
          >
            {DEALERS.map((d) => (
              <article
                key={d.brand}
                data-dealer-card
                className="flex w-full flex-col"
              >
                {/* Brand label sits above the image */}
                <h3
                  className="
                    mb-4 md:mb-5
                    font-[family-name:var(--font-sans)] uppercase font-thin
                    text-[32px] leading-snug
                  "
                  style={{ letterSpacing: '0.02em', color: INK }}
                >
                  {d.brand}
                </h3>

                {/*
                  Image card: portrait on tablet/desktop (matches reference proportions),
                  with 10px rounded edges to align with Credit / Upcoming sections.
                  Mobile keeps a generous 4/5 portrait.
                */}
                <div
                  className="
                    relative w-full overflow-hidden rounded-[10px]
                    aspect-[4/5]
                    md:aspect-[3/4]
                    lg:aspect-[4/5]
                    xl:aspect-[3/4]
                  "
                >
                  <img
                    src={d.img}
                    alt={d.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
