import { Badge, Container, Heading, Section } from "@/components/ui";
import type { HomeBenefit } from "@/types/business";

export interface BenefitsSectionProps { benefits: readonly HomeBenefit[] }

export function BenefitsSection({ benefits }: BenefitsSectionProps) {
  if (benefits.length === 0) return null;
  return (
    <Section aria-labelledby="benefits-title" tone="muted">
      <Container>
        <div className="max-w-3xl">
          <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">Why choose us</p>
          <Heading className="mt-2" id="benefits-title">A service experience built around clarity</Heading>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-7" key={benefit.title}>
              {benefit.isPlaceholder ? <Badge variant="accent">Placeholder</Badge> : null}
              <Heading as="h3" className="mt-4" level="h4">{benefit.title}</Heading>
              <p className="mt-3 text-muted">{benefit.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
