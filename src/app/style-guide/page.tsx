import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  Badge,
  Breadcrumbs,
  ButtonLink,
  Container,
  Heading,
  IconText,
  ResponsiveImage,
  Section,
} from "@/components/ui";
import { businessConfig } from "@/content";

export const metadata: Metadata = {
  title: "Development style guide",
  description: "Development-only visual reference for the reusable website starter.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const colors = [
  { label: "Primary", className: "bg-brand-primary", value: "--brand-primary" },
  { label: "Secondary", className: "bg-brand-secondary", value: "--brand-secondary" },
  { label: "Accent", className: "bg-brand-accent", value: "--brand-accent" },
  { label: "Page", className: "bg-page", value: "--surface-page" },
  { label: "Surface", className: "bg-surface", value: "--surface-default" },
  { label: "Muted", className: "bg-muted-surface", value: "--surface-muted" },
] as const;

const spacingSamples = [
  { label: "1", width: "w-1" },
  { label: "2", width: "w-2" },
  { label: "4", width: "w-4" },
  { label: "6", width: "w-6" },
  { label: "8", width: "w-8" },
  { label: "12", width: "w-12" },
  { label: "16", width: "w-16" },
] as const;

function CheckIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="m5 12 4.25 4.25L19 6.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.25"
      />
    </svg>
  );
}

export default function StyleGuidePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <Section spacing="compact" tone="inverse">
        <Container>
          <Badge variant="inverse">Development only</Badge>
          <Heading className="mt-5 max-w-4xl text-white" level="display" as="h1">
            Reusable visual foundation
          </Heading>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
            A restrained, readable system for trustworthy local service business
            websites. This route is unavailable in production and excluded from
            search indexing.
          </p>
        </Container>
      </Section>

      <Section spacing="compact" tone="surface">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Style guide" }]}
          />
        </Container>
      </Section>

      <Section aria-labelledby="typography-title">
        <Container>
          <Badge>Typography</Badge>
          <Heading className="mt-4" id="typography-title">
            Clear hierarchy at every screen size
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            Body copy starts large, uses comfortable line spacing, and keeps line
            lengths manageable for readers of all ages.
          </p>

          <div className="mt-10 grid gap-8 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">
                Display
              </p>
              <Heading level="display" as="h2">
                Reliable help starts here
              </Heading>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">
                Heading two
              </p>
              <Heading level="h2" as="h2">
                Services built around real needs
              </Heading>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">
                Heading three
              </p>
              <Heading level="h3" as="h3">
                A straightforward process
              </Heading>
            </div>
            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-body sm:text-xl">
                This is introductory copy for important service information. It is
                intentionally larger than common defaults and remains comfortable to
                scan on a phone.
              </p>
              <p className="mb-0 mt-4 text-base leading-7 text-muted sm:text-lg">
                Supporting copy uses a quieter color while retaining strong contrast.
                <a className="ml-1" href="#links">
                  Standard text links remain obvious.
                </a>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="color-title" tone="muted">
        <Container>
          <Badge variant="neutral">Color tokens</Badge>
          <Heading className="mt-4" id="color-title">
            Brand-aware and easy to reconfigure
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
            Brand and surface colors come from the typed business configuration and
            flow into Tailwind through CSS custom properties.
          </p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {colors.map((color) => (
              <div
                className="overflow-hidden rounded-card border border-border bg-surface shadow-card"
                key={color.label}
              >
                <div className={`h-28 border-b border-border ${color.className}`} />
                <div className="p-5">
                  <p className="mb-1 font-bold text-body">{color.label}</p>
                  <code className="text-base text-muted">{color.value}</code>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="actions-title">
        <Container>
          <Badge>Actions and focus</Badge>
          <Heading className="mt-4" id="actions-title">
            Clear choices with generous touch targets
          </Heading>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href="#forms" size="large">
              Primary action
            </ButtonLink>
            <ButtonLink href="#cards" size="large" variant="secondary">
              Secondary action
            </ButtonLink>
            <ButtonLink href="#links" variant="quiet">
              Quiet action
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-card border border-border bg-surface p-6 shadow-card">
              <Heading level="h4" as="h3">
                Keyboard focus
              </Heading>
              <p className="mt-3 text-base leading-7 text-muted sm:text-lg">
                Press Tab to inspect the high-contrast focus treatment on every
                interactive element.
              </p>
              <a
                className="mt-5 inline-flex min-h-12 items-center rounded-control px-2 font-bold text-link underline decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
                href="#forms"
              >
                Focusable example link
              </a>
            </div>
            <div className="rounded-card border border-focus bg-surface p-6 shadow-card ring-4 ring-focus ring-offset-2">
              <Heading level="h4" as="h3">
                Focus appearance
              </Heading>
              <p className="mb-0 mt-3 text-base leading-7 text-muted sm:text-lg">
                This static sample shows the visible amber focus ring against a light
                surface.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="components-title" tone="muted">
        <Container>
          <Badge variant="neutral">Reusable components</Badge>
          <Heading className="mt-4" id="components-title">
            Badges, icon text, cards, and images
          </Heading>
          <div className="mt-9 flex flex-wrap gap-3">
            <Badge>Popular service</Badge>
            <Badge variant="accent">Free estimate available</Badge>
            <Badge variant="neutral">Locally focused</Badge>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-2" id="cards">
            <article className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
              <Badge variant="neutral">Card example</Badge>
              <Heading className="mt-4" level="h3" as="h3">
                Straightforward service information
              </Heading>
              <p className="mt-4 text-lg leading-8 text-muted">
                Cards use a restrained border, practical radius, and quiet shadow to
                group related content without decorative clutter.
              </p>
              <div className="mt-6 grid gap-4">
                <IconText icon={<CheckIcon />}>
                  Readable labels and supportive detail
                </IconText>
                <IconText icon={<CheckIcon />}>
                  Simple inline SVG with no icon package
                </IconText>
              </div>
            </article>

            <article className="rounded-card border border-border bg-surface p-4 shadow-card sm:p-5">
              <ResponsiveImage
                asset={businessConfig.identity.logo}
                imageClassName="object-contain p-8"
                sizes="(min-width: 1024px) 40vw, 100vw"
                style={{ aspectRatio: "16 / 9" }}
              />
              <div className="px-2 pb-2 pt-6">
                <Heading level="h4" as="h3">
                  Consistent image treatment
                </Heading>
                <p className="mb-0 mt-3 text-base leading-7 text-muted sm:text-lg">
                  Typed dimensions prevent layout shift, while focal points support
                  future client photography.
                </p>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="forms-title" id="forms">
        <Container width="content">
          <Badge>Form controls</Badge>
          <Heading className="mt-4" id="forms-title">
            Familiar inputs with readable labels
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
            These controls demonstrate visual treatment only. No form delivery has
            been added.
          </p>

          <form className="mt-9 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-base font-bold text-body" htmlFor="guide-name">
                  Name
                </label>
                <input id="guide-name" name="guide-name" placeholder="Your name" type="text" />
              </div>
              <div>
                <label className="mb-2 block text-base font-bold text-body" htmlFor="guide-service">
                  Service
                </label>
                <select defaultValue="" id="guide-service" name="guide-service">
                  <option disabled value="">
                    Select a service
                  </option>
                  <option>Example service</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-base font-bold text-body" htmlFor="guide-message">
                  Project details
                </label>
                <textarea
                  id="guide-message"
                  name="guide-message"
                  placeholder="Tell us what you need help with"
                />
                <p className="mb-0 mt-2 text-base leading-7 text-muted">
                  Helpful guidance belongs near the field it describes.
                </p>
              </div>
            </div>
            <button
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-control border-2 border-brand-primary bg-brand-primary px-5 py-3 text-base font-bold text-white transition-colors hover:border-brand-secondary hover:bg-brand-secondary"
              type="button"
            >
              Example button
            </button>
          </form>
        </Container>
      </Section>

      <Section aria-labelledby="spacing-title" tone="inverse">
        <Container>
          <Badge variant="inverse">Spacing and shape</Badge>
          <Heading className="mt-4 text-white" id="spacing-title">
            Consistent rhythm without crowding
          </Heading>
          <div className="mt-9 grid gap-8 lg:grid-cols-2">
            <div className="rounded-card border border-white/20 bg-white/5 p-6">
              <p className="mb-5 font-bold text-white">Spacing scale</p>
              <div className="grid gap-4">
                {spacingSamples.map((sample) => (
                  <div className="flex items-center gap-4" key={sample.label}>
                    <span className="w-8 text-sm font-bold text-slate-300">
                      {sample.label}
                    </span>
                    <span className={`h-4 rounded-sm bg-brand-accent ${sample.width}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-control bg-white p-5 text-body shadow-card">
                <p className="mb-1 font-bold">Control radius</p>
                <code className="text-base text-muted">--radius-control</code>
              </div>
              <div className="rounded-card bg-white p-5 text-body shadow-card">
                <p className="mb-1 font-bold">Card radius</p>
                <code className="text-base text-muted">--radius-card</code>
              </div>
              <div className="rounded-media bg-white p-5 text-body shadow-raised sm:col-span-2">
                <p className="mb-1 font-bold">Media radius and raised shadow</p>
                <code className="text-base text-muted">--radius-media · --shadow-raised</code>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="compact" tone="surface">
        <Container>
          <Heading level="h3" as="h2">
            Foundation ready for reusable sections
          </Heading>
          <p className="mb-0 mt-3 max-w-3xl text-lg leading-8 text-muted">
            The primitives shown here are server components and contain no
            client-side state or third-party UI dependencies.
          </p>
        </Container>
      </Section>
    </main>
  );
}
