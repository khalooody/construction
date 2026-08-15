import { BrandLogo } from '@/components/BrandLogo'
import { Container } from '@/components/Container'

const nav = [
  { href: '#featured', label: 'Collection' },
  { href: '#craftsmanship', label: 'Craft' },
  { href: '#heritage', label: 'Heritage' },
  { href: '#footer', label: 'Newsletter' },
]

export function SiteHeader() {
  return (
    <header
      id="header"
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'rgba(12, 11, 10, 0.72)',
        borderColor: 'var(--color-border)',
      }}
    >
      <Container className="flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
        <a
          href="#hero"
          className="flex shrink-0 items-center py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm"
          style={{ outlineColor: 'var(--color-accent)' }}
        >
          <BrandLogo className="h-8 w-auto sm:h-10" />
        </a>
        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.2em] text-[var(--color-fg-muted)] md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              className="transition-colors hover:text-[var(--color-accent)]"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            className="rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            style={{ borderColor: 'var(--color-border)' }}
            href="#featured"
          >
            View pieces
          </a>
        </div>
      </Container>
    </header>
  )
}
