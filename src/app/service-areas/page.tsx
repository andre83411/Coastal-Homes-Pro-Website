import type { Metadata } from "next";

import { EmptyState, FinalCallToAction, PageIntro } from "@/components/sections";
import { Badge, Container, Heading, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Service Areas",
  businessConfig.pages.serviceAreas.description,
  "/service-areas",
  {
    noIndex:
      !businessConfig.features.showServiceAreas || businessConfig.serviceAreas.length === 0,
  },
);

export default function ServiceAreasPage() {
  const areas = businessConfig.features.showServiceAreas ? businessConfig.serviceAreas : [];
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "Service areas" }]} content={businessConfig.pages.serviceAreas} currentPath="/service-areas" />
      <Section tone="page">
        <Container>
          <div className="max-w-4xl">
            <Heading as="h2">General coverage</Heading>
            <p className="mt-4 text-lg leading-8 text-muted">{businessConfig.pages.serviceAreas.coverageDescription}</p>
          </div>
          {areas.length === 0 ? (
            <div className="mt-8"><EmptyState actionHref="/contact" actionLabel="Ask about your location" heading="No verified areas listed" message={businessConfig.pages.serviceAreas.emptyState} /></div>
          ) : (
            <ul className="mt-9 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <li className="rounded-card border border-border bg-surface p-6 shadow-card" key={`${area.name}-${area.region ?? ""}`}>
                  {area.isPlaceholder ? <Badge variant="accent">Placeholder area</Badge> : null}
                  <Heading as="h2" className="mt-3" level="h4">{area.name}{area.region ? `, ${area.region}` : ""}</Heading>
                  {area.description ? <p className="mb-0 mt-3 text-muted">{area.description}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
      <FinalCallToAction config={businessConfig} content={businessConfig.homepage.finalCallToAction} />
    </main>
  );
}
