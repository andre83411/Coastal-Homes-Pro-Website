import type { Metadata } from "next";

import { ButtonLink, Container, Heading, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Section tone="page" spacing="spacious">
        <Container width="narrow">
          <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">404 — Page not found</p>
          <Heading as="h1" className="mt-3" level="h1">We could not find that page</Heading>
          <p className="mt-5 text-lg text-muted">The address may be incorrect, or the page may have moved. Use one of the links below to continue.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/">Go to homepage</ButtonLink><ButtonLink href="/services" variant="secondary">Browse services</ButtonLink></div>
        </Container>
      </Section>
    </main>
  );
}
