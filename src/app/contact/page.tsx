import type { Metadata } from "next";

import { ContactForm } from "@/components/forms";
import { PageIntro } from "@/components/sections";
import { Badge, ButtonLink, Container, Heading, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { getContactFormSettings } from "@/lib/form-endpoint";
import { createPageMetadata } from "@/lib/metadata";
import type { BusinessHours, DayOfWeek } from "@/types/business";

export const metadata: Metadata = createPageMetadata(
  "Contact",
  businessConfig.pages.contact.description,
  "/contact",
);

const dayLabels: Record<DayOfWeek, string> = { monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday", saturday: "Saturday", sunday: "Sunday" };

function formatHours(hours: BusinessHours) {
  if (hours.closed || !hours.opens || !hours.closes) return "Closed";
  const format = (time: string) => {
    const [hourValue, minute] = time.split(":").map(Number);
    return `${hourValue % 12 || 12}:${String(minute).padStart(2, "0")} ${hourValue >= 12 ? "PM" : "AM"}`;
  };
  return `${format(hours.opens)}–${format(hours.closes)}`;
}

function formatDays(hours: BusinessHours) {
  const labels = hours.days.map((day) => dayLabels[day]);
  if (labels.length === 1) return labels[0];
  return `${labels[0]}–${labels.at(-1)}`;
}

export function ContactPage({ quoteMode = false }: { quoteMode?: boolean } = {}) {
  const areaSummary = businessConfig.serviceAreas.map((area) => area.name).join(", ");
  const formSettings = getContactFormSettings(businessConfig.integrations);
  const enabledServices = businessConfig.services.filter((service) => service.enabled);
  const showForm = businessConfig.features.showContactForm;
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: quoteMode ? "Request a quote" : "Contact" }]} content={businessConfig.pages.contact} currentPath={quoteMode ? "/request-a-quote" : "/contact"} />
      <Section tone="page">
        <Container className={showForm ? "grid gap-8 lg:grid-cols-[0.85fr_1.15fr]" : "max-w-3xl"}>
          <div className="grid content-start gap-6">
            <section aria-labelledby="contact-methods-title" className="rounded-card border border-border bg-surface p-6 shadow-card">
              <Heading id="contact-methods-title" level="h3">Contact methods</Heading>
              <address className="mt-5 grid gap-4 not-italic">
                <a data-analytics-event="phone_click" href={`tel:${businessConfig.contact.phone}`}>Call {businessConfig.contact.phoneDisplay}</a>
                <a href={`mailto:${businessConfig.contact.email}`}>{businessConfig.contact.email}</a>
                {businessConfig.contact.address ? <p className="mb-0">{businessConfig.contact.address.streetAddress}<br />{businessConfig.contact.address.city}, {businessConfig.contact.address.state} {businessConfig.contact.address.postalCode}</p> : null}
              </address>
              {businessConfig.features.showScheduling && businessConfig.integrations.schedulingUrl ? (
                <ButtonLink analyticsEvent="scheduling_click" className="mt-5" href={businessConfig.integrations.schedulingUrl} rel="noopener noreferrer" target="_blank" variant="secondary">Open scheduling</ButtonLink>
              ) : null}
            </section>
            <section aria-labelledby="hours-title" className="rounded-card border border-border bg-surface p-6 shadow-card">
              <Heading id="hours-title" level="h3">Business hours</Heading>
              <dl className="mt-5 grid gap-3">
                {businessConfig.hours.map((hours) => (
                  <div className="flex justify-between gap-4" key={hours.days.join("-")}>
                    <dt className="font-bold">{formatDays(hours)}</dt>
                    <dd className="text-right text-muted">{formatHours(hours)}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {businessConfig.features.showServiceAreas && areaSummary ? (
              <section aria-labelledby="contact-area-title" className="rounded-card border border-border bg-surface p-6 shadow-card">
                <Heading id="contact-area-title" level="h3">Service-area summary</Heading>
                <p className="mb-0 mt-4 text-muted">{areaSummary}</p>
              </section>
            ) : null}
          </div>

          {showForm ? <section aria-labelledby="quote-form-title" className="rounded-card border border-border bg-muted-surface p-6 shadow-card sm:p-8">
            <Badge variant="accent">Formspree-ready form</Badge>
            <Heading className="mt-4" id="quote-form-title" level="h3">{businessConfig.pages.contact.formHeading}</Heading>
            <p className="mt-4 text-muted">{businessConfig.pages.contact.formPlaceholder}</p>
            <ContactForm
              endpoint={formSettings.endpoint}
              services={enabledServices}
              testMode={formSettings.testMode}
            />
          </section> : null}
        </Container>
      </Section>
      {businessConfig.integrations.mapEmbedUrl ? (
        <Section aria-labelledby="map-title" tone="muted" spacing="compact">
          <Container>
            <Heading id="map-title" level="h3">Map</Heading>
            <iframe className="mt-6 min-h-96 w-full rounded-media border border-border bg-surface" loading="lazy" referrerPolicy="no-referrer" src={businessConfig.integrations.mapEmbedUrl} title={`${businessConfig.identity.name} map`} />
          </Container>
        </Section>
      ) : null}
    </main>
  );
}

export default ContactPage;
