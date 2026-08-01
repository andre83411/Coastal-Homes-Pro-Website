import type { Metadata } from "next";

import { FinalCallToAction, PageIntro } from "@/components/sections";
import { Badge, ButtonLink, Container, Heading, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Services",
  businessConfig.pages.services.description,
  "/services",
);

export default function ServicesPage() {
  const enabledServices = businessConfig.services.filter((service) => service.enabled);
  const categories = [...new Set(enabledServices.map((service) => service.category))];

  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} content={businessConfig.pages.services} currentPath="/services" />
      <Section aria-labelledby="service-categories-title" tone="page">
        <Container>
          <Heading id="service-categories-title">{businessConfig.pages.services.categoryHeading}</Heading>
          <div className="mt-10 grid gap-12">
            {categories.map((category) => (
              <section aria-labelledby={`category-${category.replaceAll(" ", "-")}`} key={category}>
                <Heading as="h2" id={`category-${category.replaceAll(" ", "-")}`} level="h3">{category}</Heading>
                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {enabledServices.filter((service) => service.category === category).map((service) => (
                    <article className="flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card" key={service.slug}>
                      {service.isPlaceholder ? <Badge className="w-fit" variant="accent">Placeholder service</Badge> : null}
                      <Heading as="h3" className="mt-4" level="h4">{service.name}</Heading>
                      <p className="mt-3 flex-1 text-muted">{service.shortDescription}</p>
                      <ButtonLink className="mt-6" href={`/services/${service.slug}`} variant="secondary">View service details</ButtonLink>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>
      <Section aria-labelledby="service-area-context-title" tone="muted" spacing="compact">
        <Container width="content">
          <Heading id="service-area-context-title" level="h3">Service-area context</Heading>
          <p className="mb-0 mt-4 text-muted">{businessConfig.pages.services.serviceAreaContext}</p>
          {businessConfig.features.showServiceAreas && businessConfig.serviceAreas.length > 0 ? <ButtonLink className="mt-6" href="/service-areas" variant="secondary">View configured service areas</ButtonLink> : null}
        </Container>
      </Section>
      <FinalCallToAction config={businessConfig} content={businessConfig.homepage.finalCallToAction} />
    </main>
  );
}
