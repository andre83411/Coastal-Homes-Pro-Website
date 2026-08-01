"use client";

import { useEffect } from "react";

import { ButtonLink, Container, Heading, Section } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Unhandled route error", { digest: error.digest });
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1}>
      <Section tone="page" spacing="spacious">
        <Container width="narrow">
          <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">Something went wrong</p>
          <Heading as="h1" className="mt-3" level="h1">This page could not be displayed</Heading>
          <p className="mt-5 text-lg text-muted">Try loading the page again. If the problem continues, return to the homepage.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="inline-flex min-h-12 w-fit items-center justify-center rounded-control border-2 border-brand-primary bg-brand-primary px-5 py-3 font-bold text-white hover:border-brand-secondary hover:bg-brand-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus" onClick={reset} type="button">Try again</button>
            <ButtonLink href="/" variant="secondary">Go to homepage</ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
