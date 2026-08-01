import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FaqSection, FinalCallToAction, PageIntro, ProcessSteps } from "@/components/sections";
import { Badge, ButtonLink, Container, Heading, ResponsiveImage, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo";
import { createServiceJsonLd } from "@/lib/structured-data";

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return businessConfig.services
    .filter((service) => service.enabled)
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = businessConfig.services.find((item) => item.enabled && item.slug === slug);
  if (!service) return {};
  return createPageMetadata(service.name, service.shortDescription, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = businessConfig.services.find((item) => item.enabled && item.slug === slug);
  if (!service) notFound();

  const relatedServices = businessConfig.services.filter(
    (item) => item.enabled && item.slug !== service.slug && item.category === service.category,
  );
  const relevantFaqs = businessConfig.faqs.filter((faq) => faq.serviceSlugs?.includes(service.slug));

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={createServiceJsonLd(service, businessConfig)} />
      <PageIntro
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.name }]}
        content={{ eyebrow: service.category, heading: service.name, description: service.shortDescription, isPlaceholder: service.isPlaceholder }}
        currentPath={`/services/${service.slug}`}
      />
      <Section tone="page">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <Heading as="h2">Service overview</Heading>
            <p className="mt-5 text-lg leading-8 text-muted">{service.longDescription}</p>
            {service.commonTasks.length > 0 ? (
              <div className="mt-9">
                <Heading as="h3" level="h3">Common tasks</Heading>
                <ul className="mt-5 grid gap-3 pl-6">
                  {service.commonTasks.map((task) => <li key={task}>{task}</li>)}
                </ul>
              </div>
            ) : null}
          </div>
          {service.image ? (
            <div>
              <ResponsiveImage asset={service.image} sizes="(min-width: 1024px) 40vw, 100vw" />
              {service.image.isPlaceholder ? <Badge className="mt-3" variant="accent">Placeholder image</Badge> : null}
            </div>
          ) : (
            <aside className="rounded-card border border-border bg-muted-surface p-6">
              <Heading as="h2" level="h4">Discuss this service</Heading>
              <p className="mt-3 text-muted">Share the property and project details needed to confirm whether this service is a fit.</p>
              <ButtonLink analyticsEvent="quote_click" className="mt-5" href={businessConfig.callsToAction.primary.href}>{businessConfig.callsToAction.primary.label}</ButtonLink>
            </aside>
          )}
        </Container>
      </Section>

      {service.benefits.length > 0 ? (
        <Section aria-labelledby="service-benefits-title" tone="muted">
          <Container>
            <Heading id="service-benefits-title">Benefits</Heading>
            <ul className="mt-7 grid list-none gap-5 p-0 md:grid-cols-2">
              {service.benefits.map((benefit) => <li className="rounded-card border border-border bg-surface p-6 shadow-card" key={benefit}>{service.isPlaceholder ? <Badge className="mb-3" variant="accent">Placeholder</Badge> : null}<p className="mb-0 font-bold">{benefit}</p></li>)}
            </ul>
          </Container>
        </Section>
      ) : null}

      <ProcessSteps steps={businessConfig.homepage.processSteps} />

      {businessConfig.features.showServiceAreas && businessConfig.serviceAreas.length > 0 ? (
        <Section aria-labelledby="service-page-area-title" tone="muted" spacing="compact">
          <Container width="content">
            <Heading id="service-page-area-title" level="h3">Service-area information</Heading>
            <p className="mt-4 text-muted">{businessConfig.pages.services.serviceAreaContext}</p>
            <ButtonLink className="mt-5" href="/service-areas" variant="secondary">Check service areas</ButtonLink>
          </Container>
        </Section>
      ) : null}

      {relatedServices.length > 0 ? (
        <Section aria-labelledby="related-services-title" tone="page">
          <Container>
            <Heading id="related-services-title" level="h3">Related services</Heading>
            <div className="mt-6 flex flex-wrap gap-3">
              {relatedServices.map((item) => <ButtonLink href={`/services/${item.slug}`} key={item.slug} variant="secondary">{item.name}</ButtonLink>)}
            </div>
          </Container>
        </Section>
      ) : null}

      <FaqSection faqs={relevantFaqs} />
      <FinalCallToAction config={businessConfig} content={businessConfig.homepage.finalCallToAction} />
    </main>
  );
}
