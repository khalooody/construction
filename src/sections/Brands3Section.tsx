import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Brands3Section — "Preserving Your Legacy"
 * ─────────────────────────────────────────────
 * نسخة قابلة لإعادة الاستخدام من سكشن CareSection:
 *  • عنوان + بطاقتان متساويتان (تسمية + صورة عرضية).
 *  • على الجوال: عمود واحد. على md+: عمودان.
 * عدّل مصفوفة ITEMS + العنوان فقط لإعادة الاستخدام.
 */

const INK = '#0a0a0a'

type BrandItem = {
  label: string
  img:   string
  alt:   string
}

const ITEMS: BrandItem[] = [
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

export function Brands3Section() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="brands-3"
      ref={root}
      /* same vertical rhythm as neighboring sections */
      className="
        relative w-full overflow-hidden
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
          {/* ── Section heading — word by word from the left ── */}
          <div data-reveal>
            <RevealText
              as="h2"
              split="words"
              text="Preserving Your Legacy"
              color="#1F2937"
              className="
                font-[family-name:var(--font-sans)] uppercase font-thin
                mb-8 md:mb-12
                text-2xl md:text-[32px] lg:text-[38px]
                xl:text-[57px]
                xl:!leading-none
              "
              style={{ letterSpacing: '0.02em' }}
            />
          </div>

          {/* ── Two equal cards — cascade in from the left ── */}
          <div
            data-cascade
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

                {/* Landscape image — mouse drift + smooth hover zoom */}
                <RevealImage
                  src={item.img}
                  alt={item.alt}
                  reveal={false}
                  zoom={1.15}
                  className="w-full rounded-[10px] aspect-[4/3] md:aspect-[3/2]"
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
