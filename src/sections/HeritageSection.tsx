import { Container } from '@/components/Container'
import { ScrollReveal } from '@/components/ScrollReveal'

const pillars = [
  {
    title: 'Discreet luxury',
    body: 'No loud logos — identity lives in proportion, negative space, and how light moves across metal.',
  },
  {
    title: 'Small batches',
    body: 'Production caps keep quality stable and resale narratives honest for collectors.',
  },
  {
    title: 'Human service',
    body: 'Real watchmakers answer the concierge line. Same-day video consults in key cities.',
  },
]

export function HeritageSection() {
  return (
    <ScrollReveal
      id="heritage"
      className="border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)] py-24 sm:py-28"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
            Heritage
          </p>
          <h2 data-reveal className="mt-4 text-4xl sm:text-5xl">
            Built for collectors who wear their pieces.
          </h2>
          <p data-reveal className="mt-6 text-[1.05rem] text-[var(--color-fg-muted)]">
            Luxary began as a private circle of movement finishers and case makers. Today the
            studio opens a limited public allocation each season — always direct, never
            mass-market.
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              data-reveal
              className="rounded-[var(--radius-xl)] border p-7"
              style={{
                borderColor: 'var(--color-border)',
                background: 'linear-gradient(180deg, var(--color-bg-soft), var(--color-bg))',
              }}
            >
              <h3 className="text-2xl">{pillar.title}</h3>
              <p className="mt-4 text-[var(--color-fg-muted)]">{pillar.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </ScrollReveal>
  )
}
