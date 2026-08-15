import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { useBlogReveal } from '@/lib/useBlogReveal'

const INK   = '#0a0a0a'
const AMBER = '#C47B3A'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

type Brand = {
  id:   string
  name: string
  img:  string
  alt:  string
}

const BRANDS: Brand[] = [
  { id: 'rolex', name: 'Rolex',           img: '/dealer-rolex.png', alt: 'Rolex Submariner Date with green dial' },
  { id: 'olevs', name: 'Olevs',           img: '/dealer-olevs.png', alt: 'Olevs chronograph diver wristwatch' },
  { id: 'swc',   name: 'SWC Convertible', img: '/dealer-swc.png',   alt: 'Swiss Watch Company skeleton movement' },
]

export function BrandsSection() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="brands"
      ref={root}
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg-body)', color: INK }}
    >
      {/* ── Heading ── */}
      <div
        data-reveal
        className="px-6 md:px-12 xl:px-14 pt-10 md:pt-16 xl:pt-20 pb-8 md:pb-12"
      >
        <RevealText
          as="p"
          split="words"
          text="Unique Brands"
          color={AMBER}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(0.6rem, 0.8vw, 0.72rem)',
            letterSpacing: '0.18em',
            fontWeight:    500,
            textTransform: 'uppercase',
            marginBottom:  '0.6rem',
          }}
        />
        <RevealText
          as="h2"
          split="words"
          text="Authorized Dealer Of"
          color={INK}
          style={{
            fontFamily:    FONT,
            fontSize:      'clamp(2rem, 4.2vw, 4.2rem)',
            fontWeight:    300,
            lineHeight:    1.05,
            letterSpacing: '0.02em',
            margin:        0,
            textTransform: 'uppercase',
          }}
        />
      </div>

      {/* ── Full-width 3-column card grid — cards cascade in from the left ── */}
      <div
        data-cascade
        className="
          grid grid-cols-1 gap-4
          sm:grid-cols-3 sm:gap-5
          xl:gap-6
          px-4 sm:px-6 xl:px-8
          pb-10 md:pb-16 xl:pb-20
        "
      >
        {BRANDS.map((b) => (
          <article key={b.id} className="flex flex-col">
            {/* Portrait image — mouse drift + smooth hover zoom */}
            <RevealImage
              src={b.img}
              alt={b.alt}
              reveal={false}
              zoom={1.15}
              className="w-full rounded-[10px]"
              style={{ aspectRatio: '3 / 4' }}
            />

            {/* Brand label + learn more */}
            <div className="pt-4 md:pt-5">
              <h3
                style={{
                  fontFamily:    FONT,
                  fontSize:      'clamp(0.95rem, 1.3vw, 1.3rem)',
                  fontWeight:    500,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color:         INK,
                  margin:        '0 0 0.3rem',
                }}
              >
                {b.name}
              </h3>
              <a
                href={`#brand-${b.id}`}
                style={{
                  display:        'inline-block',
                  fontFamily:     FONT,
                  fontSize:       'clamp(0.58rem, 0.7vw, 0.65rem)',
                  letterSpacing:  '0.16em',
                  fontWeight:     500,
                  color:          INK,
                  textTransform:  'uppercase',
                  textDecoration: 'none',
                  opacity:        0.5,
                }}
                className="transition-opacity duration-200 hover:opacity-100"
              >
                Learn More
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
