import type { Metadata } from "next";

import { PageIntro } from "@/components/sections";
import { ButtonLink, Container, Heading, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Thank You",
  businessConfig.pages.thankYou.description,
  "/contact/thank-you",
  { noIndex: true },
);

export default function ThankYouPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }, { label: "Thank you" }]} content={businessConfig.pages.thankYou} currentPath="/contact/thank-you" />
      <Section tone="page">
        <Container width="content">
          <div className="rounded-card border border-border bg-surface p-7 shadow-card sm:p-10">
            <Heading as="h2" level="h3">What happens next</Heading>
            <p className="mt-4 text-muted">{businessConfig.pages.thankYou.nextSteps}</p>
            <p className="mt-5 font-bold">This route should be used only after a configured form provider confirms successful submission.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/">Return home</ButtonLink><ButtonLink analyticsEvent="phone_click" href={`tel:${businessConfig.contact.phone}`} variant="secondary">Call {businessConfig.contact.phoneDisplay}</ButtonLink></div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
