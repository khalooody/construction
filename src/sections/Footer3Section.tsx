import { Fragment, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FlipLink } from '@/components/FlipLink'
import { BrandLogo } from '@/components/BrandLogo'
import { FONT } from '@/lib/fonts'
import { HASH_ROUTES, useHashNavigate } from '@/lib/links'
import { useT } from '@/lib/i18n'

/**
 * Footer3Section
 * ─────────────────────────────────────────────────────────────────────
 * Dark, centered footer:
 *  • Corner "+" marks + centered logo, with a divider beneath.
 *  • Six link columns.
 *  • Centered social icons.
 *  • Bottom divider + centered copyright.
 *
 * Entrance mirrors FaqSection: divider lines scale in, the logo fades up,
 * words reveal with an opacity + blur stagger, social icons slide in.
 *
 * Reusable: edit COLUMNS / DATA to repurpose.
 * ─────────────────────────────────────────────────────────────────────
 */

const WHITE = '#ffffff'
const MUTED = '#8a8a8a'
const LINE  = 'rgba(255,255,255,0.14)'
const GOLD  = '#F4C20D'   // navbar-style roll-in colour

type FooterLink = { ar: string; en: string; href: string }

const COLUMNS: Array<{ ar: string; en: string; links: FooterLink[] }> = [
  { ar: 'روابط سريعة', en: 'Quick Links', links: [
    { ar: 'عن الشركة', en: 'About', href: '#about' },
    { ar: 'المشاريع', en: 'Projects', href: '#projects' },
    { ar: 'خدماتنا', en: 'Services', href: '#services' },
    { ar: 'توظيف', en: 'Careers', href: '#careers' },
  ] },
  { ar: 'خدماتنا', en: 'Services', links: [
    { ar: 'الطرق السريعة', en: 'Highways', href: '#services' },
    { ar: 'الجسور الخرسانية', en: 'Concrete Bridges', href: '#services' },
    { ar: 'التقاطعات المرورية', en: 'Interchanges', href: '#services' },
  ] },
  { ar: 'الشركة', en: 'Company', links: [
    { ar: 'الجودة والسلامة', en: 'Quality & Safety', href: '#quality' },
    { ar: 'المسؤولية الأجتماعية', en: 'Social Responsibility', href: '#csr' },
    { ar: 'المركز الاعلامي', en: 'Media Center', href: '#media' },
    { ar: 'مركز الموارد', en: 'Resource Center', href: '#resources' },
  ] },
  { ar: 'الدعم', en: 'Support', links: [
    { ar: 'تواصل معنا', en: 'Contact us', href: '#contact' },
    { ar: 'سياسة الخصوصية', en: 'Privacy Policy', href: '#' },
    { ar: 'الشروط والأحكام', en: 'Terms & Conditions', href: '#' },
  ] },
  { ar: 'تواصل معنا', en: 'Contact', links: [
    { ar: 'الرياض، المملكة العربية السعودية', en: 'Riyadh, Saudi Arabia', href: '#contact' },
    { ar: '+966 11 000 0000', en: '+966 11 000 0000', href: 'tel:+96611000000' },
    { ar: 'info@nationalshield.sa', en: 'info@nationalshield.sa', href: 'mailto:info@nationalshield.sa' },
  ] },
]

const COPYRIGHT = { ar: '© 2026 درع الوطن للمقاولات. جميع الحقوق محفوظة', en: '© 2026 National Shield Contracting. All rights reserved' }

/** Renders text as individually animatable word spans (FaqSection pattern). */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span data-f3-word className="inline-block" style={{ willChange: 'opacity, filter' }}>
            {word}
          </span>
          {' '}
        </Fragment>
      ))}
    </>
  )
}

/** Social icon set */
const SOCIALS = [
  { label: 'Facebook',  path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.55-.14-2.84-.14C11.92 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z' },
  { label: 'Instagram', path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.13 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.86 5.86 0 002.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.13-1.38 5.86 5.86 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.13A5.86 5.86 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.41-10.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z' },
  { label: 'YouTube',   path: 'M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 00.5 6.2 31.5 31.5 0 000 12a31.5 31.5 0 00.5 5.8 3.02 3.02 0 002.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 002.12-2.14A31.5 31.5 0 0024 12a31.5 31.5 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6z' },
  { label: 'X (Twitter)', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
]

export function Footer3Section() {
  const root = useRef<HTMLElement>(null)
  const resolveHashLink = useHashNavigate()
  const t = useT()

  // ── Entrance: FaqSection timeline (lines → logo → words → icons) ──
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const q = gsap.utils.selector(el)

      const words = q('[data-f3-word]')
      const lines = q('[data-f3-line]')
      const logo  = q('[data-f3-logo]')
      const icons = q('[data-f3-icon]')
      const flips = q('.footer-flip')

      gsap.set(flips, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(words, { opacity: 0, filter: 'blur(12px)' })
      gsap.set(lines, { opacity: 0, scaleX: 0, transformOrigin: 'left center' })
      gsap.set(logo,  { opacity: 0, y: 12, filter: 'blur(10px)' })
      gsap.set(icons, { opacity: 0, y: 8 })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([words, logo, flips], { opacity: 1, y: 0, filter: 'blur(0px)' })
        gsap.set(lines, { opacity: 1, scaleX: 1 })
        gsap.set(icons, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })

      tl.to(logo,  { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' })
      tl.to(lines, { opacity: 1, scaleX: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12 }, '-=0.7')
      tl.to(words, { opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.015 }, '-=0.8')
      tl.to(flips, { opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.03 }, '-=0.75')
      tl.to(icons, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, '-=0.5')

    },
    { scope: root },
  )

  return (
    <section
      id="footer-3"
      ref={root}
      className="relative w-full"
      style={{
        backgroundColor: '#000000',
        color:           WHITE,
        padding:         'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 5vw, 5rem) 0',
      }}
    >
      {/* Corner + marks */}
      {[
        { top: '1.4rem', left: '1.4rem' },
        { top: '1.4rem', right: '1.4rem' },
        { bottom: '1.4rem', left: '1.4rem' },
        { bottom: '1.4rem', right: '1.4rem' },
      ].map((pos, i) => (
        <span key={i} aria-hidden style={{ position: 'absolute', color: MUTED, fontSize: '1rem', lineHeight: 1, ...pos }}>+</span>
      ))}

      {/* Logo */}
      <div data-f3-logo className="flex justify-center" style={{ padding: 'clamp(2rem, 4vw, 3.5rem) 0 clamp(2.5rem, 5vw, 4rem)' }}>
        <BrandLogo variant="white" style={{ height: 'clamp(40px, 5vw, 64px)', width: 'auto' }} />
      </div>

      {/* Divider */}
      <span data-f3-line style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }} />

      {/* Columns */}
      <div
        className="mx-auto grid"
        style={{
          maxWidth:            '1500px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap:                 'clamp(2rem, 4vw, 3rem)',
          padding:             'clamp(2.5rem, 5vw, 4.5rem) 0 clamp(2rem, 4vw, 3.5rem)',
        }}
      >
        {COLUMNS.map((col, ci) => (
          <div key={ci}>
            <h3
              style={{
                fontFamily:    FONT,
                fontSize:      'clamp(1rem, 1.3vw, 1.25rem)',
                fontWeight:    500,
                color:         WHITE,
                margin:        '0 0 clamp(0.9rem, 1.6vw, 1.4rem)',
              }}
            >
              <Words text={t(col.ar, col.en)} />
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {col.links.map((link, li) => {
                const handler = HASH_ROUTES[link.href] ? resolveHashLink(link.href) : undefined
                return (
                  <li key={li} style={{ marginBottom: '0.7rem' }}>
                    <FlipLink
                      label={t(link.ar, link.en)}
                      href={link.href}
                      onClick={handler ? (e) => { e.preventDefault(); handler() } : undefined}
                      rollColor={GOLD}
                      className="footer-flip inline-block"
                      style={{
                        fontFamily: FONT,
                        fontSize:   'clamp(0.85rem, 1vw, 0.98rem)',
                        color:      MUTED,
                      }}
                    />
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Social icons */}
      <div className="flex justify-center items-center" style={{ gap: '1.6rem', padding: '0 0 clamp(2.5rem, 5vw, 4rem)' }}>
        {SOCIALS.map((s, i) => (
          <a
            key={i}
            data-f3-icon
            href="#"
            aria-label={s.label}
            className="transition-opacity duration-300 hover:opacity-100"
            style={{ color: MUTED, opacity: 0.85 }}
            onMouseEnter={(e) => { e.currentTarget.style.color = GOLD }}
            onMouseLeave={(e) => { e.currentTarget.style.color = MUTED }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d={s.path} />
            </svg>
          </a>
        ))}
      </div>

      {/* Bottom bar */}
      <span data-f3-line style={{ display: 'block', height: '1px', background: LINE, transformOrigin: 'left center' }} />
      <p
        style={{
          fontFamily: FONT,
          fontSize:   'clamp(0.85rem, 1vw, 1rem)',
          color:      '#cfcfcf',
          textAlign:  'center',
          margin:     0,
          padding:    'clamp(1.4rem, 3vw, 2.2rem) 0',
        }}
      >
        <Words text={t(COPYRIGHT.ar, COPYRIGHT.en)} />
      </p>
    </section>
  )
}
