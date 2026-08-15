import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/register-gsap'
import { FlipLink } from '@/components/FlipLink'

/*
 * Site Footer
 * ─────────────────────────────────────────────
 * Reference layout (Semler Premium-style):
 *   • Top row : brand wordmark + 4 link/info columns.
 *   • Bottom : copyright (left) and social links (right), divided by a hairline.
 *
 * Adapted to the Aureum atelier:
 *   col 1  → boutique address (mirrors the "Semler Premium Danmark" column)
 *   col 2  → Information legal links
 *   col 3  → Authorised brands carried by the atelier
 *   col 4  → Aureum services / about
 */

const INK    = '#0a0a0a'
const COPPER = '#b87a4d'

type LinkItem = { label: string; href: string }

const INFORMATION: LinkItem[] = [
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Cookies',            href: '#' },
  { label: 'Privacy Policy',     href: '#' },
]

const BRANDS: LinkItem[] = [
  { label: 'Rolex',           href: '#' },
  { label: 'TAG Heuer',       href: '#' },
  { label: 'Patek Philippe',  href: '#' },
  { label: 'Audemars Piguet', href: '#' },
]

const AUREUM_LINKS: LinkItem[] = [
  { label: 'Contact',         href: '#' },
  { label: 'Servicing',       href: '#' },
  { label: 'Trade-In',        href: '#' },
  { label: 'Showroom Visits', href: '#' },
  { label: 'About Aureum',    href: '#' },
]

const SOCIAL: LinkItem[] = [
  { label: 'LinkedIn',  href: '#' },
  { label: 'Facebook',  href: '#' },
  { label: 'Instagram', href: '#' },
]

export function SiteFooter() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = gsap.utils.selector(el)

      gsap.from(q('[data-footer-col]'), {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })

    },
    { scope: root },
  )

  return (
    <footer
      id="footer"
      ref={root}
      className="
        relative w-full
        mt-[40px] md:mt-[100px]
        pt-12 md:pt-16 xl:pt-20
        pb-6 md:pb-8
      "
      style={{
        backgroundColor: 'var(--color-bg-body)',
        color:           INK,
      }}
    >
      <div
        className="
          mx-auto w-full max-w-[1440px]
          px-6 md:px-12 lg:px-16
          xl:pl-[80px] xl:pr-[80px]
        "
      >
        {/* ── Top row : 5 columns (logo + 4 link groups) ── */}
        <div
          className="
            grid grid-cols-2 gap-x-8 gap-y-12
            md:grid-cols-5 md:gap-10
            lg:gap-12
            xl:gap-16
            md:items-start
          "
        >
          {/* Brand wordmark */}
          <div
            data-footer-col
            className="col-span-2 md:col-span-1"
          >
            <a href="#hero" aria-label="Aureum — Home">
              <img
                src="/aureum-logo-dark.webp"
                alt="Aureum — Elegant Lifestyle"
                className="w-[140px] md:w-[160px] xl:w-[180px] h-auto"
                decoding="async"
              />
            </a>
          </div>

          {/* Column 1 — Boutique */}
          <FooterColumn heading="Aureum Geneva">
            <p
              className="font-[family-name:var(--font-sans)] text-[13px]"
              style={{ lineHeight: 1.7, color: 'rgba(10,10,10,0.75)' }}
            >
              18 Rue du Temps<br />
              1201 Geneva, Switzerland
            </p>
          </FooterColumn>

          {/* Column 2 — Information */}
          <FooterColumn heading="Information">
            <FooterLinkList items={INFORMATION} />
          </FooterColumn>

          {/* Column 3 — Brands */}
          <FooterColumn heading="Brands">
            <FooterLinkList items={BRANDS} />
          </FooterColumn>

          {/* Column 4 — Aureum */}
          <FooterColumn heading="Aureum">
            <FooterLinkList items={AUREUM_LINKS} />
          </FooterColumn>
        </div>

        {/* ── Bottom row : copyright + social ── */}
        <div
          className="
            mt-12 md:mt-16
            border-t pt-5 md:pt-6
            flex flex-col gap-4
            md:flex-row md:items-center md:justify-between
          "
          style={{ borderColor: 'rgba(10,10,10,0.12)' }}
        >
          <p
            className="font-[family-name:var(--font-sans)] text-[12px]"
            style={{ letterSpacing: '0.02em', color: 'rgba(10,10,10,0.65)' }}
          >
            © {new Date().getFullYear()} Aureum Atelier — All rights reserved.
          </p>

          <ul
            className="
              flex flex-wrap items-center gap-x-6 gap-y-2
              font-[family-name:var(--font-sans)] uppercase text-[11px]
            "
            style={{ letterSpacing: '0.22em', color: 'rgba(10,10,10,0.65)' }}
          >
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <FlipLink label={s.label} href={s.href} rollColor={COPPER} className="inline-block" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

/* ── Internal building blocks ─────────────────────────────────────────── */

function FooterColumn({
  heading,
  children,
}: {
  heading: string
  children: React.ReactNode
}) {
  return (
    <div data-footer-col>
      <h3
        className="
          font-[family-name:var(--font-sans)] font-medium
          text-[13px] md:text-[14px]
          mb-4 md:mb-5
        "
        style={{ letterSpacing: '0.02em', color: INK }}
      >
        {heading}
      </h3>
      {children}
    </div>
  )
}

function FooterLinkList({ items }: { items: LinkItem[] }) {
  return (
    <ul className="flex flex-col gap-2.5 md:gap-3">
      {items.map((item) => (
        <li key={item.label}>
          <FlipLink
            label={item.label}
            href={item.href}
            rollColor={COPPER}
            className="font-[family-name:var(--font-sans)] text-[13px] inline-block"
            style={{ color: 'rgba(10,10,10,0.75)' }}
          />
        </li>
      ))}
    </ul>
  )
}
