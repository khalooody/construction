import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/*
 * Upcoming Events
 * ─────────────────────────────────────────────
 * Layout: section header + 2-column event grid.
 *  • Left/featured card: large landscape image, two CTAs (outlined + filled).
 *  • Right/secondary card: smaller image, single outlined CTA. Top-aligned.
 * Mobile: cards stack full width.
 */

const INK     = '#0a0a0a'
const COPPER  = '#b87a4d'

type Event = {
  date:  string
  title: string
  body:  string
  img:   string
  alt:   string
}

const FEATURED: Event = {
  date:  'May 9, 2026',
  title: 'The Geneva Showcase Premiere',
  body:  "Be the first to witness the unveiling of this year's most highly anticipated Swiss masterpieces.",
  img:   '/event-geneva.png',
  alt:   'Crowd entering Watches and Wonders Geneva exhibition hall',
}

const SECONDARY: Event = {
  date:  'May 20, 2026',
  title: 'An Evening of Complications: VIP Dinner',
  body:  'A private dining experience and hands-on exhibition featuring rare tourbillons and perpetual calendars.',
  img:   '/event-vip.png',
  alt:   'Patek Philippe display at Watches and Wonders Geneva',
}

/* ── Reusable copper triangle arrow ───────────────────────────────────── */
function Arrow({ fill = COPPER }: { fill?: string }) {
  return (
    <svg
      className="shrink-0"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <polygon points="2,1 13,7 2,13" fill={fill} />
    </svg>
  )
}

/* ── Outlined CTA (READ MORE) ─────────────────────────────────────────── */
function OutlinedCTA({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="
        inline-flex w-fit items-center gap-3
        border px-4 py-2.5
        transition-colors duration-300
      "
      style={{
        fontSize:      '0.7rem',
        letterSpacing: '0.18em',
        fontWeight:    500,
        borderColor:   'rgba(10,10,10,0.45)',
        color:         INK,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = COPPER)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(10,10,10,0.45)')}
    >
      <span className="uppercase">{label}</span>
      <Arrow />
    </a>
  )
}

/* ── Filled CTA (SEE ALL EVENTS) ──────────────────────────────────────── */
function FilledCTA({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="
        inline-flex w-fit items-center gap-3
        px-4 py-2.5 text-white
        transition-opacity duration-300
        hover:opacity-90
      "
      style={{
        fontSize:        '0.7rem',
        letterSpacing:   '0.18em',
        fontWeight:      500,
        backgroundColor: COPPER,
      }}
    >
      <span className="uppercase">{label}</span>
      <Arrow fill="#ffffff" />
    </a>
  )
}

export function UpcomingSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = gsap.utils.selector(el)

      gsap.from(q('[data-upcoming-heading]'), {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })

      gsap.from(q('[data-event-card]'), {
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
      id="upcoming"
      ref={root}
      /* same vertical rhythm (40px mobile via main gap · 100px md+) */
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
          data-upcoming-heading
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
          Upcoming Events
        </h2>

        {/* ── Cards grid ── */}
        <div
          className="
            grid grid-cols-1 gap-12
            md:grid-cols-[1.7fr_1fr] md:gap-10
            lg:gap-16
            xl:grid-cols-[2.4fr_1fr] xl:gap-[80px]
            md:items-start
          "
        >
          {/* ── Featured (large) ── */}
          <article data-event-card className="flex flex-col">
            <div className="relative w-full overflow-hidden rounded-[10px] aspect-[16/11] xl:aspect-[16/10]">
              <img
                src={FEATURED.img}
                alt={FEATURED.alt}
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p
              className="mt-5"
              style={{
                fontSize:   '0.8125rem',
                color:      'rgba(10,10,10,0.65)',
                lineHeight: 1.4,
              }}
            >
              {FEATURED.date}
            </p>

            <h3
              className="
                mt-3 font-[family-name:var(--font-sans)] uppercase font-thin
                text-[24px] leading-snug
              "
              style={{
                letterSpacing: '0.02em',
                color:         INK,
              }}
            >
              {FEATURED.title}
            </h3>

            <p
              className="mt-4 max-w-[44ch] text-pretty"
              style={{
                fontSize:   'clamp(0.875rem, 1vw, 1rem)',
                lineHeight: 1.65,
                color:      'rgba(10,10,10,0.75)',
              }}
            >
              {FEATURED.body}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <OutlinedCTA label="Read More"      href="#"     />
              <FilledCTA   label="See All Events" href="#"     />
            </div>
          </article>

          {/* ── Secondary (smaller) ── */}
          <article
            data-event-card
            className="
              flex w-full flex-col
              xl:max-w-[420px] xl:mx-auto
              md:sticky md:top-[80px] md:self-start
            "
          >
            {/* VIP: taller 16:9 on mobile · xl+ shortened band like ref 2 (less vertical dominance vs text) */}
            <div className="relative w-full overflow-hidden rounded-[10px] aspect-video">
              <img
                src={SECONDARY.img}
                alt={SECONDARY.alt}
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p
              className="mt-4"
              style={{
                fontSize:   '0.75rem',
                color:      'rgba(10,10,10,0.65)',
                lineHeight: 1.4,
              }}
            >
              {SECONDARY.date}
            </p>

            <h3
              className="
                mt-2 font-[family-name:var(--font-sans)] uppercase font-thin
                text-[24px] leading-snug
              "
              style={{
                letterSpacing: '0.02em',
                color:         INK,
              }}
            >
              {SECONDARY.title}
            </h3>

            <p
              className="mt-3 max-w-[40ch] text-pretty"
              style={{
                fontSize:   'clamp(0.8125rem, 0.9vw, 0.9rem)',
                lineHeight: 1.6,
                color:      'rgba(10,10,10,0.75)',
              }}
            >
              {SECONDARY.body}
            </p>

            <div className="mt-5">
              <OutlinedCTA label="Read More" href="#" />
            </div>
          </article>
        </div>
        </div>
      </div>
    </section>
  )
}
