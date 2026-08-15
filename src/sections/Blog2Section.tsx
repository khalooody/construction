import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { FlipLink } from '@/components/FlipLink'
import { useBlogReveal } from '@/lib/useBlogReveal'

/**
 * Place post images at:
 *  public/blog2-img-1.jpg  — Geneva showcase
 *  public/blog2-img-2.jpg  — VIP dinner
 */

const INK   = '#1A1A1A'
const MUTED = '#aaaaaa'
const AMBER = '#C47B3A'
const FONT  = "'Instrument Sans', system-ui, sans-serif"

type Post = {
  date:  string
  title: string
  body:  string
  img:   string
}

const POSTS: Post[] = [
  {
    date:  'May 9, 2026',
    title: 'THE GENEVA SHOWCASE PREMIERE',
    body:  'Be the first to witness the unveiling of this year\'s most highly anticipated Swiss masterpieces.',
    img:   '/blog2-img-1.png',
  },
  {
    date:  'May 9, 2026',
    title: 'AN EVENING OF COMPLICATIONS: VIP DINNER',
    body:  'A private dining experience and hands-on exhibition featuring rare tourbillons and perpetual calendars.',
    img:   '/blog2-img-2.png',
  },
]

export function Blog2Section() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="blog-2"
      ref={root}
      className="light-section w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-bg-body)',
        padding: 'clamp(4rem, 7vw, 7rem) clamp(1.5rem, 6vw, 5rem)',
        color: INK,
      }}
    >
      <div className="mx-auto w-full max-w-[1400px]">

        {/* ── Header row ── */}
        <div
          data-reveal
          className="grid items-start"
          style={{ gridTemplateColumns: '1fr 1fr', gap: 'clamp(2rem, 6vw, 6rem)', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {/* Left — headline */}
          <h2
            style={{
              fontFamily: FONT,
              fontSize:   'clamp(2.8rem, 5.5vw, 5rem)',
              fontWeight: 500,
              lineHeight: 1.05,
              margin:     0,
            }}
          >
            <RevealText as="span" split="words" text="Blog" color={INK} />{' '}
            <RevealText as="span" split="words" text="&" color={MUTED} />
            <br />
            <RevealText as="span" split="words" text="Resources" color={MUTED} />
          </h2>

          {/* Right — description + CTA */}
          <div className="flex flex-col items-start justify-center" style={{ paddingTop: '0.5rem' }}>
            <RevealText
              as="p"
              split="words"
              text="See how we've helped clients achieve their real estate dreams, one successful move at a time."
              style={{
                fontFamily:   FONT,
                fontSize:     'clamp(0.85rem, 1.1vw, 1rem)',
                lineHeight:   1.65,
                color:        INK,
                marginBottom: '1.4rem',
                maxWidth:     '480px',
              }}
            />

            <a
              href="#blog"
              data-rt-item
              className="btn-lux btn-lux--primary inline-flex items-center rounded-full"
              style={{
                backgroundColor: INK,
                color:           '#ffffff',
                padding:         '0.65rem 1.4rem',
                fontSize:        'clamp(0.65rem, 0.8vw, 0.72rem)',
                letterSpacing:   '0.1em',
                fontWeight:      500,
                fontFamily:      FONT,
              }}
            >
              <span>VISIT OUR BLOG</span>
              <span className="btn-lux__reveal" aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* ── Post rows ── */}
        {POSTS.map((post, i) => (
          <article
            key={i}
            data-card
            data-reveal
            style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }}
          >
            <div
              className="grid items-center"
              style={{
                gridTemplateColumns: '1fr 1.4fr',
                gap:                 'clamp(2rem, 5vw, 5rem)',
                padding:             'clamp(2rem, 4vw, 3.5rem) 0',
              }}
            >
              {/* Left — text */}
              <div className="flex flex-col items-start">
                <RevealText
                  as="p"
                  split="words"
                  text={post.date}
                  color={MUTED}
                  style={{
                    fontFamily:    FONT,
                    fontSize:      '0.72rem',
                    letterSpacing: '0.04em',
                    marginBottom:  '1.4rem',
                  }}
                />

                <RevealText
                  as="h3"
                  split="words"
                  text={post.title}
                  color={INK}
                  style={{
                    fontFamily:    FONT,
                    fontSize:      'clamp(1.1rem, 1.8vw, 1.6rem)',
                    fontWeight:    500,
                    letterSpacing: '0.04em',
                    lineHeight:    1.2,
                    marginBottom:  '1rem',
                  }}
                />

                <RevealText
                  as="p"
                  split="words"
                  text={post.body}
                  color="rgba(17,17,17,0.65)"
                  style={{
                    fontFamily:   FONT,
                    fontSize:     'clamp(0.8rem, 0.95vw, 0.9rem)',
                    lineHeight:   1.65,
                    marginBottom: '1.8rem',
                    maxWidth:     '38ch',
                  }}
                />

                <FlipLink
                  label="READ MORE"
                  href="#"
                  rollColor={AMBER}
                  className="inline-flex items-center rounded-full border"
                  style={{
                    borderColor:   'rgba(17,17,17,0.35)',
                    color:         INK,
                    padding:       '0.55rem 1.2rem',
                    fontSize:      'clamp(0.62rem, 0.78vw, 0.7rem)',
                    letterSpacing: '0.12em',
                    fontWeight:    500,
                    fontFamily:    FONT,
                  }}
                />
              </div>

              {/* Right — image */}
              <RevealImage
                src={post.img}
                alt={post.title}
                from="right"
                zoom={1.15}
                className="w-full"
                style={{ aspectRatio: '16 / 10', borderRadius: '4px' }}
              />
            </div>
          </article>
        ))}

        {/* ── Bottom divider + SEE MORE NEWS ── */}
        <div
          data-reveal
          style={{ borderTop: '1px solid rgba(0,0,0,0.12)', paddingTop: 'clamp(2rem, 4vw, 3rem)' }}
          className="flex justify-center"
        >
          <a
            href="#blog"
            data-rt-item
            className="btn-lux btn-lux--amber inline-flex items-center rounded-full"
            style={{
              backgroundColor: AMBER,
              color:           '#ffffff',
              padding:         '0.7rem 1.8rem',
              fontSize:        'clamp(0.62rem, 0.8vw, 0.72rem)',
              letterSpacing:   '0.14em',
              fontWeight:      500,
              fontFamily:      FONT,
            }}
          >
            <span>SEE MORE NEWS</span>
            <span className="btn-lux__reveal" aria-hidden>→</span>
          </a>
        </div>

      </div>
    </section>
  )
}
