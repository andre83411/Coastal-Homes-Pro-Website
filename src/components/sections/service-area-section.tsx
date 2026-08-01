import { Badge, ButtonLink, Container, Heading, Section } from "@/components/ui";
import type { ServiceArea } from "@/types/business";

export interface ServiceAreaSectionProps { areas: readonly ServiceArea[]; enabled: boolean }

export function ServiceAreaSection({ areas, enabled }: ServiceAreaSectionProps) {
  if (!enabled || areas.length === 0) return null;
  return (
    <Section aria-labelledby="service-area-title" tone="surface">
      <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">Service area</p>
          <Heading className="mt-2" id="service-area-title">Proud to serve the local community</Heading>
          <ButtonLink className="mt-6" href="/service-areas" variant="secondary">View service-area details</ButtonLink>
        </div>
        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
          {areas.map((area) => (
            <li className="rounded-card border border-border bg-page p-5" key={`${area.name}-${area.region ?? ""}`}>
              {area.isPlaceholder ? <Badge variant="accent">Placeholder</Badge> : null}
              <p className="mb-0 mt-2 font-extrabold">{area.name}{area.region ? `, ${area.region}` : ""}</p>
              {area.description ? <p className="mb-0 mt-2 text-muted">{area.description}</p> : null}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
