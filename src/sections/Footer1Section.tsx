import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FlipLink } from '@/components/FlipLink'

/**
 * Footer1Section
 * ─────────────────────────────────────────────────────────────────────
 * Dark footer:
 *  • Left  — small lead line + oversized "Let's talk".
 *  • Mid   — link columns (Navigations / Help) each with a connector line + dot.
 *  • Right — "Back to top" with an up arrow.
 *  • Bottom bar — copyright + credit, above a full-width divider.
 *
 * Entrance mirrors FaqSection exactly:
 *  • divider / connector lines scale in,
 *  • dots fade up,
 *  • words reveal with an opacity + blur stagger,
 *  • the arrow slides in.
 *
 * Reusable: edit DATA to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const FONT  = "'Instrument Sans', system-ui, sans-serif"
const WHITE = '#ffffff'
const MUTED = '#8a8a8a'
const LINE  = 'rgba(255,255,255,0.16)'
const GOLD  = '#c9a962'   // navbar-style roll-in colour

const DATA = {
  lead:    'Get updates on the latest industry trends.',
  big:     'Let’s talk',
  columns: [
    { title: 'Navigations', links: ['About Us', 'Product Builder', 'Shop', 'My Account'] },
    { title: 'Help',        links: ['Privacy Policy', 'Terms And Conditions', 'Contact Us'] },
  ],
  copyright: '@2026 SINGER. all rights reserved',
  credit:    'Design By Khalid',
}

/** Renders text as individually animatable word spans (FaqSection pattern). */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span data-f1-word className="inline-block" style={{ willChange: 'opacity, filter' }}>
            {word}
          </span>
          {' '}
        </Fragment>
      ))}
    </>
  )
}

export function Footer1Section() {
  const root = useRef<HTMLElement>(null)

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  // ── Entrance: FaqSection timeline (lines → dots → words → icon) ──
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const words  = q('[data-f1-word]')
      const hlines = q('[data-f1-line]')
      const vlines = q('[data-f1-vline]')
      const dots   = q('[data-f1-dot]')
      const icon   = q('[data-f1-icon]')
      const flips  = q('.footer-flip')

      gsap.set(flips,  { opacity: 0, filter: 'blur(12px)' })
      gsap.set(words,  { opacity: 0, filter: 'blur(12px)' })
      gsap.set(hlines, { opacity: 0, scaleX: 0, transformOrigin: 'left center' })
      gsap.set(vlines, { opacity: 0, scaleY: 0, transformOrigin: 'top center' })
      gsap.set(dots,   { opacity: 0, y: 6 })
      gsap.set(icon,   { opacity: 0, y: 10 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([words, flips], { opacity: 1, filter: 'blur(0px)' })
        gsap.set([hlines, vlines], { opacity: 1, scaleX: 1, scaleY: 1 })
        gsap.set([dots, icon], { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })

      tl.to([hlines, vlines], { opacity: 1, scaleX: 1, scaleY: 1, duration: 1.1, ease: 'power3.out', stagger: 0.1 })
      tl.to(dots,  { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, '-=0.9')
      tl.to(words, { opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.025 }, '-=0.7')
      tl.to(flips, { opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.04 }, '-=0.7')
      tl.to(icon,  { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.6')

    },
    { scope: root },
  )

  return (
    <section
      id="footer-1"
      ref={root}
      className="flex w-full flex-col justify-end"
      style={{
        minHeight:       '75vh',
        backgroundColor: '#000000',
        color:           WHITE,
        backgroundImage: 'linear-gradient(to bottom, #161616 0%, #000000 38%)',
      }}
    >
      <div style={{ padding: 'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem) clamp(1.5rem, 3vw, 2.5rem)' }}>
        {/* ── Top region ── */}
        <div
          className="grid items-start"
          style={{
            gridTemplateColumns: 'minmax(0, 1.3fr) auto auto auto',
            gap:                 'clamp(2rem, 5vw, 5rem)',
            alignItems:          'start',
          }}
        >
          {/* Left — lead + big heading */}
          <div>
            <p
              style={{
                fontFamily: FONT,
                fontSize:   'clamp(0.92rem, 1.1vw, 1.1rem)',
                fontWeight: 400,
                color:      WHITE,
                margin:     '0 0 clamp(0.8rem, 1.6vw, 1.4rem)',
              }}
            >
              <Words text={DATA.lead} />
            </p>
            <h2
              style={{
                fontFamily:    FONT,
                fontSize:      'clamp(4rem, 12vw, 12rem)',
                fontWeight:    500,
                lineHeight:    0.92,
                letterSpacing: '-0.03em',
                color:         WHITE,
                margin:        0,
              }}
            >
              <Words text={DATA.big} />
            </h2>
          </div>

          {/* Link columns */}
          {DATA.columns.map((col, ci) => (
            <div key={ci} className="flex" style={{ gap: '0.9rem' }}>
              {/* Connector: dot + vertical line */}
              <div className="flex flex-col items-center self-stretch" style={{ paddingTop: '0.45rem' }}>
                <span
                  data-f1-dot
                  className="relative inline-flex items-center justify-center shrink-0"
                  style={{ width: '11px', height: '11px', borderRadius: '50%', border: `1px solid ${MUTED}` }}
                >
                  <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: WHITE }} />
                </span>
                <span
                  data-f1-vline
                  style={{ width: '1px', flex: 1, background: LINE, marginTop: '6px', transformOrigin: 'top center' }}
                />
              </div>

              {/* Heading + links */}
              <div>
                <h3
                  style={{
                    fontFamily:    FONT,
                    fontSize:      'clamp(1.05rem, 1.4vw, 1.3rem)',
                    fontWeight:    500,
                    color:         WHITE,
                    margin:        '0 0 clamp(0.9rem, 1.6vw, 1.3rem)',
                    whiteSpace:    'nowrap',
                  }}
                >
                  <Words text={col.title} />
                </h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {col.links.map((link, li) => (
                    <li key={li} style={{ marginBottom: '0.55rem' }}>
                      <FlipLink
                        label={link}
                        href="#"
                        rollColor={GOLD}
                        className="footer-flip inline-block"
                        style={{
                          fontFamily: FONT,
                          fontSize:   'clamp(0.92rem, 1.1vw, 1.05rem)',
                          color:      MUTED,
                          whiteSpace: 'nowrap',
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* Back to top */}
          <button
            data-f1-icon
            type="button"
            onClick={toTop}
            className="flex flex-col items-center self-center transition-opacity duration-300 hover:opacity-60"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: WHITE }}
          >
            <span aria-hidden style={{ fontSize: 'clamp(1.4rem, 2vw, 1.9rem)', lineHeight: 1, marginBottom: '0.5rem' }}>↑</span>
            <span
              style={{
                fontFamily:    FONT,
                fontSize:      'clamp(0.72rem, 0.85vw, 0.85rem)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color:         WHITE,
                whiteSpace:    'nowrap',
              }}
            >
              Back to top
            </span>
          </button>
        </div>

        {/* ── Bottom bar ── */}
        <span
          data-f1-line
          style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center', margin: 'clamp(3rem, 6vw, 6rem) 0 clamp(1.4rem, 2.5vw, 2rem)' }}
        />
        <div className="flex items-center justify-between" style={{ gap: '1rem', flexWrap: 'wrap' }}>
          <p style={{ fontFamily: FONT, fontSize: 'clamp(0.82rem, 1vw, 0.95rem)', color: MUTED, margin: 0 }}>
            <Words text={DATA.copyright} />
          </p>
          <p style={{ fontFamily: FONT, fontSize: 'clamp(0.82rem, 1vw, 0.95rem)', color: MUTED, margin: 0 }}>
            <Words text={DATA.credit} />
          </p>
        </div>
      </div>
    </section>
  )
}
