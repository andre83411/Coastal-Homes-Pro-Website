import { Badge, ButtonLink, Container, Heading, Section } from "@/components/ui";
import type { Service } from "@/types/business";

export interface FeaturedServicesProps { services: readonly Service[] }

export function FeaturedServices({ services }: FeaturedServicesProps) {
  if (services.length === 0) return null;
  return (
    <Section aria-labelledby="featured-services-title" tone="page">
      <Container>
        <div className="max-w-3xl">
          <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">Services</p>
          <Heading className="mt-2" id="featured-services-title">How we can help</Heading>
          <p className="mt-4 text-lg text-muted">Explore the configured services below, then request a quote for your property.</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <article className="flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card sm:p-7" key={service.slug}>
              <span aria-hidden="true" className="text-lg font-extrabold text-brand-primary">{String(index + 1).padStart(2, "0")}</span>
              {service.isPlaceholder ? <Badge className="mt-4 w-fit" variant="accent">Placeholder</Badge> : null}
              <Heading as="h3" className="mt-4" level="h4">{service.name}</Heading>
              <p className="mt-3 flex-1 text-muted">{service.shortDescription}</p>
              <ButtonLink className="mt-6" href={`/services/${service.slug}`} variant="quiet">Learn about this service</ButtonLink>
            </article>
          ))}
        </div>
        <ButtonLink className="mt-8" href="/services" variant="secondary">View all services</ButtonLink>
      </Container>
    </Section>
  );
}
