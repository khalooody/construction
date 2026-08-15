import { Container } from '@/components/Container'
import { ScrollReveal } from '@/components/ScrollReveal'

const pieces = [
  {
    name: 'Aurora GMT',
    detail: 'Dual-time · 40mm · sunray copper',
    price: 'From $6,400',
  },
  {
    name: 'Nocturne diver',
    detail: '300m · ceramic insert · lume plot',
    price: 'From $5,200',
  },
  {
    name: 'Monolith dress',
    detail: 'Ultra-thin · onyx dial · manual wind',
    price: 'From $7,900',
  },
]

export function FeaturedSection() {
  return (
    <ScrollReveal id="featured" className="border-t border-[var(--color-border)] py-24 sm:py-28">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              Curated selection
            </p>
            <h2 className="mt-3 max-w-xl text-4xl sm:text-5xl">Featured arrivals</h2>
          </div>
          <p data-reveal className="max-w-md text-[1.02rem]">
            Each reference is bench-tested, regulated in-house, and delivered with a signed
            certificate of authenticity.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pieces.map((piece) => (
            <article
              key={piece.name}
              data-reveal
              className="group flex flex-col gap-5 rounded-[var(--radius-xl)] border p-6 transition hover:-translate-y-1"
              style={{
                background: 'var(--color-bg-elevated)',
                borderColor: 'var(--color-border)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border"
                style={{
                  borderColor: 'var(--color-border)',
                  background:
                    'radial-gradient(circle at 30% 20%, var(--color-glow), transparent 55%), var(--color-bg-soft)',
                }}
              >
                <div
                  className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-70 transition group-hover:scale-105"
                  style={{
                    borderColor: 'var(--color-accent)',
                    boxShadow: '0 10px 50px rgba(0,0,0,0.45)',
                  }}
                  aria-hidden
                />
              </div>
              <div>
                <h3 className="text-2xl">{piece.name}</h3>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{piece.detail}</p>
              </div>
              <div className="mt-auto flex items-center justify-between text-sm">
                <span className="text-[var(--color-fg-muted)]">{piece.price}</span>
                <span className="uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Reserve
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
