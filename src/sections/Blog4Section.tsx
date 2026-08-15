import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { FlipLink } from '@/components/FlipLink'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Images:
 *  news-dress-watch.png   — Movado on Esquire book        (already in public/)
 *  news-tourbillon.png    — multiple watches on marble    (already in public/)
 *  blog4-img-3.jpg        — Rolex Daytona on rocks        (save to public/)
 *  blog4-img-4.jpg        — watches in wooden tray        (save to public/)
 *  hero-desktop-4-bg.jpg  — beach resort aerial           (already in public/)
 *  hero-desktop-5-bg.jpg  — hotel lobby                   (already in public/)
 */

const INK   = '#1A1A1A'
const AMBER = '#C47B3A'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

type Post = { img: string; date: string; category: string; title: string; body: string }

const POSTS: Post[] = [
  {
    img:      '/news-dress-watch.png',
    date:     'May 9, 2026',
    category: 'Heritage',
    title:    'The Renaissance of the Dress Watch',
    body:     'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year.',
  },
  {
    img:      '/news-tourbillon.png',
    date:     'May 12, 2026',
    category: 'Collecting',
    title:    'Understanding the Tourbillon',
    body:     'A deep dive into the most mesmerizing and complex movement in modern watchmaking.',
  },
  {
    img:      '/product-rolex-daytona.png',
    date:     'May 15, 2026',
    category: 'Spotlight',
    title:    'Rolex Daytona: Icons Never Fade',
    body:     'How the Cosmograph Daytona became the definitive sports chronograph of our time.',
  },
  {
    img:      '/blog2-img-1.png',
    date:     'May 18, 2026',
    category: 'Lifestyle',
    title:    "The Collector's Corner",
    body:     'Inside the curated world of serious collectors who treat every watch as a chapter.',
  },
  {
    img:      '/hero-desktop-4-bg.webp',
    date:     'May 21, 2026',
    category: 'Travel',
    title:    'Waterfront Escapes & Wrist Candy',
    body:     "Where the world's most celebrated resorts meet the watches made for their shores.",
  },
  {
    img:      '/hero-desktop-5-bg.jpg',
    date:     'May 24, 2026',
    category: 'Events',
    title:    'An Evening at the Grand Salon',
    body:     'Recapping a private unveiling that brought together collectors from three continents.',
  },
]

export function Blog4Section() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="blog-4"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding: 'clamp(4rem, 7vw, 7rem) clamp(1rem, 3vw, 2.5rem)',
        color: INK,
      }}
    >
      <div className="w-full">

        {/* ── Header ── */}
        <div
          data-reveal
          className="flex items-end justify-between"
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)', borderBottom: '1px solid rgba(17,17,17,0.10)', paddingBottom: '1.5rem' }}
        >
          <RevealText
            as="h2"
            split="words"
            text="Our Latest Stories"
            color={INK}
            style={{
              fontFamily:    FONT,
              fontSize:      'clamp(2rem, 5.5vw, 6rem)',
              fontWeight:    500,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              lineHeight:    1.0,
              margin:        0,
            }}
          />

          <a
            href="#blog"
            data-rt-item
            className="btn-lux btn-lux--amber hidden md:inline-flex items-center rounded-full shrink-0"
            style={{
              backgroundColor: AMBER,
              color:           '#ffffff',
              padding:         '0.65rem 1.4rem',
              fontSize:        '0.7rem',
              letterSpacing:   '0.12em',
              fontWeight:      500,
              fontFamily:      FONT,
              marginBottom:    '0.2rem',
            }}
          >
            <span>VIEW ALL</span>
            <span className="btn-lux__reveal" aria-hidden>→</span>
          </a>
        </div>

        {/* ── 3-column grid ── */}
        <div
          data-cascade
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 2vw, 1.8rem)',
          }}
        >
          {POSTS.map((post, i) => (
            <article
              key={i}
              className="flex flex-col"
            >
              {/* Image — mouse drift + hover zoom (no slide; the whole card reveals) */}
              <RevealImage
                src={post.img}
                alt={post.title}
                reveal={false}
                zoom={1.15}
                className="w-full"
                style={{ aspectRatio: '16 / 10', borderRadius: '6px' }}
              />

              {/* Meta row */}
              <div className="flex items-center gap-3" style={{ marginTop: '1rem' }}>
                <RevealText
                  as="span"
                  split="words"
                  text={post.category}
                  color={AMBER}
                  style={{
                    fontFamily:    FONT,
                    fontSize:      '0.65rem',
                    letterSpacing: '0.12em',
                    fontWeight:    500,
                    textTransform: 'uppercase',
                  }}
                />
                <span style={{ color: 'rgba(17,17,17,0.25)', fontSize: '0.6rem' }}>•</span>
                <RevealText
                  as="span"
                  split="words"
                  text={post.date}
                  color="rgba(17,17,17,0.45)"
                  style={{
                    fontFamily:    FONT,
                    fontSize:      '0.68rem',
                    letterSpacing: '0.03em',
                  }}
                />
              </div>

              {/* Title */}
              <RevealText
                as="h3"
                split="words"
                text={post.title}
                color={INK}
                style={{
                  fontFamily: FONT,
                  fontSize:   'clamp(0.95rem, 1.3vw, 1.15rem)',
                  fontWeight: 500,
                  lineHeight: 1.3,
                  margin:     '0.5rem 0 0.5rem',
                }}
              />

              {/* Body */}
              <RevealText
                as="p"
                split="words"
                text={post.body}
                color="rgba(17,17,17,0.58)"
                style={{
                  fontFamily:   FONT,
                  fontSize:     'clamp(0.78rem, 0.9vw, 0.86rem)',
                  lineHeight:   1.65,
                  flexGrow:     1,
                  marginBottom: '1.1rem',
                }}
              />

              {/* CTA — navbar-style char roll */}
              <FlipLink
                label="READ MORE"
                href="#"
                rollColor={AMBER}
                className="inline-flex items-center self-start"
                style={{
                  fontFamily:    FONT,
                  fontSize:      '0.7rem',
                  letterSpacing: '0.1em',
                  fontWeight:    500,
                  color:         INK,
                  textTransform: 'uppercase',
                  borderBottom:  '1px solid rgba(17,17,17,0.3)',
                  paddingBottom: '2px',
                }}
              />
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
