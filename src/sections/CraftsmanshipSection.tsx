import { Container } from '@/components/Container'
import { ScrollReveal } from '@/components/ScrollReveal'

const steps = [
  {
    title: 'Alloy & finishing',
    copy: 'Cases are machined, hand-satinized, and polished across multiple axes to catch light without glare.',
  },
  {
    title: 'Regulation',
    copy: 'Movements are tested across six positions and temperature steps before sign-off.',
  },
  {
    title: 'Service promise',
    copy: 'Annual health checks with complimentary pressure testing for registered owners.',
  },
]

export function CraftsmanshipSection() {
  return (
    <ScrollReveal id="craftsmanship" className="py-24 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.92fr_minmax(0,1fr)] lg:gap-16">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[var(--radius-xl)] border px-10 py-12 sm:px-14"
          style={{
            borderColor: 'var(--color-border)',
            background:
              'radial-gradient(circle at 12% 20%, rgba(201,169,98,0.18), transparent 45%), var(--color-bg-elevated)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)]">Inside the bench</p>
          <h2 className="mt-4 max-w-sm text-4xl leading-tight sm:text-5xl">Precision without theatrics.</h2>
          <p className="mt-8 max-w-md text-[1.02rem] text-[var(--color-fg-muted)]">
            We obsess over tactile details: the glide of crown threads, the firm click of bezels,
            how lume settles into recesses — all before a reference leaves the atelier.
          </p>
          <div
            className="pointer-events-none absolute -right-8 bottom-0 h-64 w-64 rounded-full opacity-55"
            style={{ background: 'var(--color-glow)' }}
            aria-hidden
          />
        </div>
        <ul className="flex flex-col gap-7">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              className="flex gap-6 border-b pb-7 last:border-b-0"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <span className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-accent)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-3 text-[var(--color-fg-muted)]">{step.copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </ScrollReveal>
  )
}
