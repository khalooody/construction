import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'

/*
 * Your Legacy Awaits — closing CTA
 * ─────────────────────────────────────────────
 * Full-bleed dark watch-tray background with two stacked panels:
 *   • LEFT  : "NEW BUYER AGREEMENT?" eyebrow → "YOUR LEGACY AWAITS" headline
 *             → supporting concierge copy.
 *   • RIGHT : white card "Schedule Your Private Consultation" with email
 *             input and copper SEND CTA.
 *
 * Mobile : panels stack, card sits below the headline text.
 * md+    : two-column flex with the card pinned to the right.
 */

const INK    = '#0a0a0a'
const COPPER = '#b87a4d'

function Arrow({ fill = COPPER, size = 16 }: { fill?: string; size?: number }) {
  return (
    <svg
      className="shrink-0"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <polygon points="2,1 13,7 2,13" fill={fill} />
    </svg>
  )
}

export function LegacyCTASection() {
  const root   = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [email, setEmail] = useState('')

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const q = gsap.utils.selector(el)

      if (!reduced) {
        // ظهور مربوط بالتمرير (scrub) فينعكس عند الرجوع للأعلى.
        gsap.from(q('[data-legacy-copy] > *'), {
          opacity: 0, y: 28,
          duration: 0.9, stagger: 0.14, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 50%', end: 'top 12%', scrub: 1 },
        })

        gsap.from(q('[data-legacy-card]'), {
          opacity: 0, y: 32, scale: 0.98,
          duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 48%', end: 'top 10%', scrub: 1 },
        })
      }

      // ── بارالاكس الخلفية عند التمرير ──
      const bg = imgRef.current
      if (bg && !reduced) {
        gsap.fromTo(
          bg,
          { yPercent: -8 },
          {
            yPercent: 8, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        )
      }

      // ── حركة الخلفية تتبع الماوس ──
      if (bg && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const xTo = gsap.quickTo(bg, 'x', { duration: 1, ease: 'power3' })
        const yTo = gsap.quickTo(bg, 'y', { duration: 1, ease: 'power3' })

        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect()
          const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2
          const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2
          xTo(nx * 14)
          yTo(ny * 12)
        }

        el.addEventListener('mousemove', onMove)
        return () => {
          el.removeEventListener('mousemove', onMove)
        }
      }

    },
    { scope: root },
  )

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    /* Form wiring happens elsewhere; this just clears local state. */
    setEmail('')
  }

  return (
    <section
      id="legacy-cta"
      ref={root}
      className="
        relative w-full overflow-hidden
        mt-0
        md:mt-[100px]
        xl:mt-[100px]
      "
    >
      {/* ── Background photo ── */}
      <img
        ref={imgRef}
        src="/cta-bacground.webp"
        alt=""
        aria-hidden
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        style={{ transform: 'scale(1.18)', willChange: 'transform' }}
        loading="lazy"
        decoding="async"
      />
      {/* ── Dark overlay for legibility ── */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.50) 45%, rgba(0,0,0,0.25) 75%, rgba(0,0,0,0.12) 100%)',
        }}
      />

      {/* ── Content sits above both background layers ── */}
      <div
        className="
          relative z-10 mx-auto w-full max-w-[1440px]
          pl-2 pr-3 md:pl-4 md:pr-8 lg:pl-5 lg:pr-5
          xl:pl-5 xl:pr-5
          py-16 md:py-24 xl:py-[120px]
        "
      >
        <div
          className="
            grid grid-cols-1 gap-12
            md:grid-cols-[1.4fr_1fr] md:gap-10
            lg:gap-16
            xl:grid-cols-[1.6fr_1fr] xl:gap-[80px]
            md:items-center
          "
        >
          {/* ── Left: copy block ── */}
          <div data-legacy-copy className="text-white">
            <p
              className="
                font-[family-name:var(--font-sans)] uppercase font-medium
                text-[11px] md:text-[12px]
              "
              style={{ letterSpacing: '0.22em', color: 'rgba(255,255,255,0.85)' }}
            >
              New Buyer Agreement?
            </p>

            <h2
              className="
                mt-4 md:mt-6
                font-[family-name:var(--font-sans)] uppercase font-medium
                text-[34px] leading-[1.05]
                md:text-[52px] lg:text-[64px] xl:text-[76px]
                xl:!leading-none
              "
              style={{ letterSpacing: '0.02em' }}
            >
              Your Legacy Awaits
            </h2>

            <p
              className="
                mt-5 md:mt-7
                max-w-[58ch]
                font-[family-name:var(--font-sans)] uppercase
                text-[12px] md:text-[13px] lg:text-[14px]
              "
              style={{
                letterSpacing: '0.14em',
                lineHeight:    1.7,
                color:         'rgba(255,255,255,0.9)',
              }}
            >
              Whether you are acquiring your first luxury timepiece or seeking the crowning
              jewel for your collection, our dedicated concierges are ready to assist you.
            </p>
          </div>

          {/* ── Right: consultation card ── */}
          <form
            data-legacy-card
            onSubmit={onSubmit}
            className="
              w-full max-w-[480px] md:ml-auto
              bg-[var(--color-surface)] rounded-[10px]
              p-6 md:p-8 xl:p-10
              shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]
            "
            style={{ color: INK }}
          >
            <h3
              className="
                font-[family-name:var(--font-sans)] font-medium
                text-[22px] md:text-[26px] lg:text-[28px]
                leading-tight
              "
              style={{ letterSpacing: '0.005em', color: INK }}
            >
              Schedule Your Private<br className="hidden md:block" /> Consultation
            </h3>

            <label htmlFor="legacy-email" className="sr-only">
              Email address
            </label>
            <input
              id="legacy-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="youremail@hotmail.com"
              autoComplete="email"
              className="
                mt-7 md:mt-8
                w-full bg-transparent outline-none
                border-0 border-b
                pb-2
                text-[15px] md:text-[16px]
                placeholder:text-[rgba(10,10,10,0.40)]
                focus:border-b-[var(--color-accent,theme(colors.amber.700))]
                transition-colors
              "
              style={{
                borderBottomColor: 'rgba(10,10,10,0.25)',
                color:             INK,
              }}
            />

            <button
              type="submit"
              className="
                mt-7 md:mt-8
                inline-flex items-center gap-3
                border px-5 py-3
                transition-colors duration-300
              "
              style={{
                fontSize:      '0.78rem',
                letterSpacing: '0.18em',
                fontWeight:    500,
                borderColor:   'rgba(10,10,10,0.45)',
                color:         INK,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = COPPER)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(10,10,10,0.45)')}
            >
              <span className="uppercase">Send</span>
              <Arrow />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
