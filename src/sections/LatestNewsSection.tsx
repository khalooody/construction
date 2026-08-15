import { useRef } from 'react'
import { RevealText } from '@/components/RevealText'
import { RevealImage } from '@/components/RevealImage'
import { FlipLink } from '@/components/FlipLink'
import { useBlogReveal } from '@/lib/useBlogReveal'

/*
 * Latest News
 * ─────────────────────────────────────────────
 * Mirror of UpcomingSection. Layout opposite:
 *   • Left  / secondary (smaller)  — sticky on md+, single Read More CTA
 *   • Right / featured  (large)    — Read More + See All News CTAs
 * Mobile : cards stack full width.
 */

const INK    = '#0a0a0a'
const COPPER = '#b87a4d'
const FONT   = "'Instrument Sans', system-ui, sans-serif"

type NewsItem = {
  date:  string
  title: string
  body:  string
  img:   string
  alt:   string
}

const FEATURED: NewsItem = {
  date:  'April 9, 2026',
  title: 'The Renaissance of the Dress Watch',
  body:  'Why vintage-inspired, ultra-thin profiles are dominating the luxury market this year…',
  img:   '/news-dress-watch.png',
  alt:   'Vintage Movado dress watch resting on an Esquire book',
}

const SECONDARY: NewsItem = {
  date:  'May 20, 2026',
  title: 'Understanding the Tourbillon',
  body:  'A deep dive into the most mesmerizing and complex movement in modern watchmaking…',
  img:   '/news-tourbillon.png',
  alt:   'Curated lineup of high-end dress watches on a marble surface',
}

/* ── Outlined CTA — navbar-style character roll on hover ─────────────────── */
function OutlinedCTA({ label, href }: { label: string; href: string }) {
  return (
    <FlipLink
      label={label}
      href={href}
      rollColor={COPPER}
      className="inline-flex w-fit items-center border px-4 py-2.5 uppercase"
      style={{
        fontSize:      '0.7rem',
        letterSpacing: '0.18em',
        fontWeight:    500,
        borderColor:   'rgba(10,10,10,0.45)',
        color:         INK,
        fontFamily:    FONT,
      }}
    />
  )
}

/* ── Filled CTA — copper pill with wipe + arrow reveal ──────────────────── */
function FilledCTA({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="btn-lux btn-lux--amber inline-flex w-fit items-center px-4 py-2.5 text-white uppercase"
      style={{
        fontSize:        '0.7rem',
        letterSpacing:   '0.18em',
        fontWeight:      500,
        backgroundColor: COPPER,
        fontFamily:      FONT,
      }}
    >
      <span>{label}</span>
      <span className="btn-lux__reveal" aria-hidden>→</span>
    </a>
  )
}

export function LatestNewsSection() {
  const root = useRef<HTMLElement>(null)
  useBlogReveal(root)

  return (
    <section
      id="latest-news"
      ref={root}
      /* same vertical rhythm as hero→credit (40px mobile via main gap · 100px md+) */
      className="
        relative w-full
        mt-0 pb-0 pt-6
        md:mt-[100px] md:py-16 md:pb-20
        xl:mt-[100px] xl:pt-16 xl:pb-0
      "
      style={{ color: INK }}
    >
      {/*
        Mirrored padding vs UpcomingSection:
        featured card hugs the right edge → bigger right inset, smaller left inset.
       */}
      <div
        className="
          mx-auto w-full
          px-6 md:px-12 lg:px-16
          xl:pl-[80px] xl:pr-[48px]
        "
      >
        <div className="w-full">
          {/* ── Section heading ── */}
          <div data-reveal>
            <RevealText
              as="h2"
              split="words"
              text="Latest News"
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

          {/* ── Cards grid — opposite of Upcoming: small left, featured right ── */}
          <div
            className="
              grid grid-cols-1 gap-12
              md:grid-cols-[1fr_1.7fr] md:gap-10
              lg:gap-16
              xl:grid-cols-[1fr_2.4fr] xl:gap-[80px]
              md:items-start
            "
          >
            {/* ── Secondary (smaller, LEFT, sticky on md+) ── */}
            <article
              data-reveal
              className="
                flex w-full flex-col
                xl:max-w-[420px] xl:mx-auto
                md:sticky md:top-[80px] md:self-start
              "
            >
              <RevealImage
                src={SECONDARY.img}
                alt={SECONDARY.alt}
                from="left"
                zoom={1.15}
                className="rounded-[10px] aspect-video"
                style={{ width: '70%' }}
              />

              <RevealText
                as="p"
                split="words"
                text={SECONDARY.date}
                color="rgba(10,10,10,0.65)"
                className="mt-4"
                style={{ fontSize: '0.75rem', lineHeight: 1.4, fontFamily: FONT }}
              />

              <RevealText
                as="h3"
                split="words"
                text={SECONDARY.title}
                color={INK}
                className="mt-2 font-[family-name:var(--font-sans)] uppercase font-thin text-[24px] leading-snug"
                style={{ letterSpacing: '0.02em' }}
              />

              <RevealText
                as="p"
                split="words"
                text={SECONDARY.body}
                color="rgba(10,10,10,0.75)"
                className="mt-3 max-w-[40ch] text-pretty"
                style={{ fontSize: 'clamp(0.8125rem, 0.9vw, 0.9rem)', lineHeight: 1.6, fontFamily: FONT }}
              />

              <div className="mt-5">
                <OutlinedCTA label="Read More" href="#" />
              </div>
            </article>

            {/* ── Featured (large, RIGHT) ── */}
            <article data-reveal data-card className="flex flex-col">
              <RevealImage
                src={FEATURED.img}
                alt={FEATURED.alt}
                from="right"
                zoom={1.15}
                className="w-full rounded-[10px] aspect-[16/11] xl:aspect-[16/10]"
              />

              <RevealText
                as="p"
                split="words"
                text={FEATURED.date}
                color="rgba(10,10,10,0.65)"
                className="mt-5"
                style={{ fontSize: '0.8125rem', lineHeight: 1.4, fontFamily: FONT }}
              />

              <RevealText
                as="h3"
                split="words"
                text={FEATURED.title}
                color={INK}
                className="mt-3 font-[family-name:var(--font-sans)] uppercase font-thin text-[24px] leading-snug"
                style={{ letterSpacing: '0.02em' }}
              />

              <RevealText
                as="p"
                split="words"
                text={FEATURED.body}
                color="rgba(10,10,10,0.75)"
                className="mt-4 max-w-[44ch] text-pretty"
                style={{ fontSize: 'clamp(0.875rem, 1vw, 1rem)', lineHeight: 1.65, fontFamily: FONT }}
              />

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <OutlinedCTA label="Read More"   href="#" />
                <FilledCTA   label="See All News" href="#" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
