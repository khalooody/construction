import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/*
 * Preserving Your Legacy
 * ─────────────────────────────────────────────
 * Two equal-weight cards introducing the brand's after-sales / restoration
 * services. Each card is just a category label + a landscape image.
 * Mobile : stacks vertically.
 * md+    : two columns of equal width.
 */

const INK = '#0a0a0a'

type CareItem = {
  label: string
  img:   string
  alt:   string
}

const ITEMS: CareItem[] = [
  {
    label: 'The Master Horologist Workshop',
    img:   '/care-master-horologist.png',
    alt:   'Hands with tweezers assembling a gold mechanical watch movement on a dark workbench',
  },
  {
    label: 'Heirloom Restoration & Servicing Clinic',
    img:   '/care-heirloom-restoration.png',
    alt:   'Watchmaker wearing a jeweler\'s loupe, placing a gear into a movement with tweezers on a green work mat',
  },
]

export function CareSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = gsap.utils.selector(el)

      gsap.from(q('[data-care-heading]'), {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })

      gsap.from(q('[data-care-card]'), {
        opacity: 0,
        y: 32,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
        delay: 0.15,
      })

    },
    { scope: root },
  )

  return (
    <section
      id="care"
      ref={root}
      /* same vertical rhythm as neighboring sections */
      className="
        relative w-full
        mt-0 pb-0 pt-6
        md:mt-[100px] md:py-16 md:pb-20
        xl:mt-[100px] xl:pt-16 xl:pb-20
      "
      style={{ color: INK }}
    >
      <div
        className="
          mx-auto w-full
          px-6 md:px-12 lg:px-16
          xl:pl-[80px] xl:pr-[80px]
        "
      >
        <div className="w-full">
          {/* ── Section heading ── */}
          <h2
            data-care-heading
            className="
              font-[family-name:var(--font-sans)] uppercase font-thin
              mb-8 md:mb-12
              text-2xl md:text-[32px] lg:text-[38px]
              xl:text-[57px]
              xl:!leading-none
            "
            style={{
              letterSpacing: '0.02em',
              color:         '#1F2937',
            }}
          >
            Preserving Your Legacy
          </h2>

          {/* ── Two equal cards ── */}
          <div
            className="
              grid grid-cols-1 gap-12
              md:grid-cols-2 md:gap-10
              lg:gap-12
              xl:gap-[40px]
              md:items-start
            "
          >
            {ITEMS.map((item) => (
              <article
                key={item.label}
                data-care-card
                className="flex w-full flex-col"
              >
                {/* Category label sits above the image, matching reference */}
                <h3
                  className="
                    mb-4 md:mb-5
                    font-[family-name:var(--font-sans)] uppercase font-thin
                    text-[18px] lg:text-[32px]
                  "
                  style={{
                    letterSpacing: '0.14em',
                    color:         INK,
                  }}
                >
                  {item.label}
                </h3>

                <div className="relative w-full overflow-hidden rounded-[10px] aspect-[4/3] md:aspect-[3/2]">
                  <img
                    src={item.img}
                    alt={item.alt}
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
