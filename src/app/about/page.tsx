import type { Metadata } from "next";

import { FinalCallToAction, PageIntro, ProcessSteps } from "@/components/sections";
import { Badge, Container, Heading, ResponsiveImage, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "About",
  businessConfig.pages.about.description,
  "/about",
);

export default function AboutPage() {
  const { about } = businessConfig.pages;
  const people = [businessConfig.identity.owner, ...businessConfig.identity.team].filter(
    (person): person is NonNullable<typeof person> => Boolean(person),
  );
  const credentials = [
    businessConfig.credentials.licenseWording,
    businessConfig.credentials.insuranceWording,
    businessConfig.credentials.bondingWording,
    ...businessConfig.credentials.associations,
  ].filter((item): item is string => Boolean(item));

  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]} content={about} currentPath="/about" />
      <Section tone="page">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Heading as="h2">{about.storyHeading}</Heading>
            {about.isPlaceholder ? <Badge className="mt-4" variant="accent">Placeholder story</Badge> : null}
            <p className="mt-5 text-lg leading-8 text-muted">{about.story}</p>
            {businessConfig.identity.yearEstablished ? (
              <p className="mt-5 font-bold">Established {businessConfig.identity.yearEstablished}</p>
            ) : null}
          </div>
          {about.image ? (
            <div className="relative">
              <ResponsiveImage asset={about.image} sizes="(min-width: 1024px) 50vw, 100vw" />
              {about.image.isPlaceholder ? <span className="absolute bottom-3 left-3 rounded-control bg-inverse-surface px-3 py-1.5 text-sm font-bold text-inverse">Placeholder image</span> : null}
            </div>
          ) : null}
        </Container>
      </Section>

      {people.length > 0 ? (
        <Section aria-labelledby="team-title" tone="muted">
          <Container>
            <Heading id="team-title">Owner and team</Heading>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {people.map((person) => (
                <article className="rounded-card border border-border bg-surface p-6 shadow-card" key={`${person.name}-${person.role}`}>
                  {person.image ? <ResponsiveImage asset={person.image} className="mb-5" sizes="(min-width: 1024px) 33vw, 100vw" /> : null}
                  {person.isPlaceholder ? <Badge variant="accent">Placeholder person</Badge> : null}
                  <Heading as="h3" className="mt-3" level="h4">{person.name}</Heading>
                  <p className="mt-2 font-bold text-brand-primary">{person.role}</p>
                  {person.biography ? <p className="mb-0 mt-3 text-muted">{person.biography}</p> : null}
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <ProcessSteps steps={businessConfig.homepage.processSteps} />

      <Section aria-labelledby="differentiators-title" tone="muted">
        <Container>
          <Heading id="differentiators-title">What shapes the service experience</Heading>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {businessConfig.homepage.benefits.map((benefit) => (
              <article className="rounded-card border border-border bg-surface p-6 shadow-card" key={benefit.title}>
                {benefit.isPlaceholder ? <Badge variant="accent">Placeholder</Badge> : null}
                <Heading as="h3" className="mt-3" level="h4">{benefit.title}</Heading>
                <p className="mb-0 mt-3 text-muted">{benefit.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {credentials.length > 0 ? (
        <Section aria-labelledby="credentials-title" tone="surface">
          <Container width="content">
            <Heading id="credentials-title">Credentials and associations</Heading>
            <ul className="mt-6 grid gap-3 pl-6">
              {credentials.map((credential) => <li key={credential}>{credential}</li>)}
            </ul>
          </Container>
        </Section>
      ) : null}

      <FinalCallToAction config={businessConfig} content={businessConfig.homepage.finalCallToAction} />
    </main>
  );
}
