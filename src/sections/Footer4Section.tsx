import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FlipLink } from '@/components/FlipLink'

/**
 * Footer4Section
 * ─────────────────────────────────────────────────────────────────────
 * Dark, full-height footer:
 *  • Top-left  — serif logo, address, social icons.
 *  • Top-right — three link columns.
 *  • Bottom    — oversized two-tone mission heading.
 *
 * Entrance mirrors FaqSection: words reveal with an opacity + blur stagger,
 * social icons slide in.
 *
 * Reusable: edit DATA / COLUMNS / MISSION to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const FONT  = "'Instrument Sans', system-ui, sans-serif"
const SERIF = "var(--font-display, 'Playfair Display', Georgia, serif)"
const WHITE = '#ffffff'
const MUTED = '#8a8a8a'
const GOLD  = '#c9a962'   // navbar-style roll-in colour

const DATA = {
  brand:   'AUREUM',
  address: ['Baghdad – Iraq', '709 street – Khalid Studio'],
}

const COLUMNS: Array<{ title: string; links: string[] }> = [
  { title: 'ABOUT US',    links: ['ABOUT US', 'TECHNOLOGY', 'ATHLETES', 'PARTNERS'] },
  { title: 'Navigations', links: ['About Us', 'Product Builder', 'Shop', 'My Account'] },
  { title: 'Help',        links: ['Privacy Policy', 'Terms And Conditions', 'Contact Us'] },
]

/** Two-tone mission heading — toggle `muted` to grey out a phrase. */
const MISSION: Array<{ text: string; muted?: boolean }> = [
  { text: 'Our Mission Is To', muted: true },
  { text: 'Empower Business' },
  { text: 'To Make Them', muted: true },
  { text: 'Look Premium' },
]

const SOCIALS = [
  { label: 'Instagram', path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.13 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.86 5.86 0 002.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.13-1.38 5.86 5.86 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.13A5.86 5.86 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.41-10.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z' },
  { label: 'X',         path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
]

/** Renders text as individually animatable word spans (FaqSection pattern). */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span data-f4-word className="inline-block" style={{ willChange: 'opacity, filter' }}>
            {word}
          </span>
          {' '}
        </Fragment>
      ))}
    </>
  )
}

export function Footer4Section() {
  const root = useRef<HTMLElement>(null)

  // ── Entrance: FaqSection timeline (words → icons) ────────────────
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const words = q('[data-f4-word]')
      const icons = q('[data-f4-icon]')
      const flips = q('.footer-flip')

      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(flips, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(icons, { opacity: 0, y: 8 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([words, flips], { opacity: 1, filter: 'blur(0px)' })
        gsap.set(icons, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })

      tl.to(words, { opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.02 })
      tl.to(flips, { opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.03 }, '-=0.7')
      tl.to(icons, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, '-=0.6')

    },
    { scope: root },
  )

  return (
    <section
      id="footer-4"
      ref={root}
      className="flex w-full flex-col justify-between"
      style={{
        minHeight:       '88vh',
        backgroundColor: '#0a0a0a',
        color:           WHITE,
        padding:         'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 5vw, 5rem) clamp(2.5rem, 5vw, 4.5rem)',
      }}
    >
      {/* ── Top region ── */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: 'minmax(0, 1fr) auto',
          gap:                 'clamp(2rem, 5vw, 5rem)',
          alignItems:          'start',
        }}
      >
        {/* Left — logo, address, socials */}
        <div>
          <h2
            style={{
              fontFamily:    SERIF,
              fontSize:      'clamp(2.2rem, 4.5vw, 3.6rem)',
              fontWeight:    500,
              letterSpacing: '0.04em',
              color:         WHITE,
              margin:        0,
            }}
          >
            <span data-f4-word className="inline-block" style={{ willChange: 'opacity, filter' }}>{DATA.brand}</span>
          </h2>

          <div style={{ marginTop: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
            {DATA.address.map((line, i) => (
              <p
                key={i}
                style={{ fontFamily: FONT, fontSize: 'clamp(0.9rem, 1.05vw, 1.05rem)', color: '#cfcfcf', margin: 0, lineHeight: 1.55 }}
              >
                <Words text={line} />
              </p>
            ))}
          </div>

          <div className="flex items-center" style={{ gap: '1.1rem', marginTop: 'clamp(1.4rem, 2.5vw, 2rem)' }}>
            {SOCIALS.map((s, i) => (
              <a
                key={i}
                data-f4-icon
                href="#"
                aria-label={s.label}
                style={{ color: MUTED }}
                onMouseEnter={(e) => { e.currentTarget.style.color = WHITE }}
                onMouseLeave={(e) => { e.currentTarget.style.color = MUTED }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Right — link columns */}
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(3, auto)', gap: 'clamp(2rem, 4vw, 4.5rem)' }}
        >
          {COLUMNS.map((col, ci) => (
            <div key={ci}>
              <h3
                style={{
                  fontFamily: FONT,
                  fontSize:   'clamp(1rem, 1.3vw, 1.25rem)',
                  fontWeight: 500,
                  color:      WHITE,
                  margin:     '0 0 clamp(0.9rem, 1.6vw, 1.4rem)',
                  whiteSpace: 'nowrap',
                }}
              >
                <Words text={col.title} />
              </h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {col.links.map((link, li) => (
                  <li key={li} style={{ marginBottom: '0.7rem' }}>
                    <FlipLink
                      label={link}
                      href="#"
                      rollColor={GOLD}
                      className="footer-flip inline-block"
                      style={{ fontFamily: FONT, fontSize: 'clamp(0.88rem, 1vw, 1rem)', color: MUTED, whiteSpace: 'nowrap' }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom — two-tone mission heading ── */}
      <h2
        style={{
          fontFamily:    FONT,
          fontSize:      'clamp(2rem, 4.2vw, 4rem)',
          fontWeight:    500,
          lineHeight:    1.18,
          letterSpacing: '-0.015em',
          margin:        'clamp(3rem, 8vw, 6rem) 0 0',
          maxWidth:      '20ch',
        }}
      >
        {MISSION.map((seg, i) => (
          <Fragment key={i}>
            {seg.muted ? (
              <span style={{ color: MUTED }}><Words text={seg.text} /></span>
            ) : (
              <span style={{ color: WHITE }}><Words text={seg.text} /></span>
            )}
          </Fragment>
        ))}
      </h2>
    </section>
  )
}
