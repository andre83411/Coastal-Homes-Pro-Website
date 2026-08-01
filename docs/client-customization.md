# Client Customization Guide

This starter keeps business content in typed repository files. The sample business is fictional, and every populated sample value is marked `[PLACEHOLDER]` or `isPlaceholder: true`. Replace all placeholder content before a site is published.

## Files to edit for a new client

Start with these files:

- `src/content/business.ts` — identity, contact details, hours, branding, calls to action, feature flags, integrations, and SEO defaults.
- `src/content/home.ts` — homepage hero, trust placeholders, benefits, process steps, and final call-to-action copy.
- `src/content/pages.ts` — about, services, projects, service-area, contact, and thank-you page introductions and supporting copy.
- `src/content/legal.ts` — starter privacy and terms copy that requires appropriate professional review.
- `src/content/services.ts` — service names, slugs, descriptions, benefits, and service images.
- `src/content/faqs.ts` — verified frequently asked questions and answers.
- `src/content/projects.ts` — real, client-approved project information. Leave empty when unavailable.
- `src/content/testimonials.ts` — genuine, attributable, client-approved testimonials only. Leave empty when unavailable.
- `public/images/brand` — logos, favicons, and social-sharing brand assets.
- `public/images/services` — service photography.
- `public/images/projects` — real project photography.
- `public/images/team` — approved owner and team photography.

The public import surface is `src/content/index.ts`. Shared interfaces are in `src/types/business.ts`. Change those interfaces only when the reusable content model itself needs to change, not merely to accommodate wording for one client.

See `docs/image-guide.md` for image sizes, formats, naming, alternative text,
compression, and the placeholder replacement checklist.

## Required fields

Runtime validation requires:

- Identity name, tagline, short description, long description, and a logo with a valid root-relative path and positive dimensions.
- Homepage hero eyebrow, heading, description, and explicit service-area label; at least one benefit and process step; and final call-to-action copy.
- Typed introductions for the about, services, projects, service-area, contact, and thank-you pages.
- Privacy and terms starter sections, review notices, and explicit not-legal-advice notices.
- Raw telephone number in E.164 format, display telephone number, valid email address, website URL, and preferred contact method.
- At least one business-hours entry. Open entries use 24-hour `HH:mm` values.
- At least one enabled service. Every service requires a category, publishing status, unique lowercase hyphenated slug, and non-empty descriptions.
- Every featured service slug must match an enabled service.
- Primary, secondary, accent, background, and text colors as six-digit hexadecimal values.
- A primary call-to-action label and destination.
- SEO site URL, default title, title template, default description, locale, social-sharing defaults, indexing settings, LocalBusiness schema type, and location model.
- The SEO title template must contain `%s`, which is replaced by a page title.
- Storefront and hybrid location models require a complete public address; service-area-only structured data omits it.

TypeScript also checks every object against its interface during development and CI.

## Optional fields

The following may be omitted or left empty when they are not verified or not needed:

- Legal business name.
- Alternate logo and favicon configuration.
- Owner, team members, biographies, and team images.
- Year established.
- Physical address.
- Service areas and postal codes.
- License, insurance, and bonding wording.
- Associations.
- Social profile URLs.
- Review platform URL, real average rating, and real review count.
- Guarantees and statistics.
- Announcement text.
- Projects and testimonials.
- Form, scheduling, map, and Google Business Profile integration values.
- Optional heading and body font settings.
- Verified geographic coordinates and price-range wording for local-business structured data.
- Per-service images and benefits.
- Per-service common tasks and related FAQ mappings.
- Optional project before-and-after image pairs.
- Homepage hero image. When it is omitted, the hero automatically uses a text-only layout.

Do not infer or invent optional information. Empty content is preferred to an unverified claim.

See `docs/seo-guide.md` for metadata, structured data, sitemap, robots, social-sharing, and search-tool setup.

## Disabling sections

Section visibility is controlled by `businessConfig.features` in `src/content/business.ts`:

- `showProjects`
- `showContactForm`
- `showTestimonials`
- `showServiceAreas`
- `showEmergencyBanner`
- `showFinancing`
- `showScheduling`
- `showAnnouncementBar`
- `showReviewsPage` (reserved; keep `false` until a reviewed reviews route is implemented)

Set a flag to `false` when the section should not appear. Also leave the associated array empty or integration unset when there is no content.

Set a service’s `enabled` field to `false` to remove it from the service overview, featured-service eligibility, and static service-page generation. Remove its slug from `featuredServiceSlugs` first.

The runtime validator rejects contradictory configurations such as:

- Projects, testimonials, or service areas enabled with an empty array.
- An emergency banner enabled while emergency service is unavailable.
- Financing enabled while financing is unavailable.
- Scheduling enabled without a scheduling URL.
- An announcement bar enabled without announcement text.
- The reserved reviews-page flag enabled before a reviewed reviews route exists.

Components must still check both the feature flag and the related content before rendering. They must return `null` rather than output an empty heading, wrapper, navigation link, or layout gap.

## Replacing placeholder content

1. Collect verified client information and approved media.
2. Replace every string marked `[PLACEHOLDER]`.
3. Set `isPlaceholder: false` only after the corresponding content or image is approved.
4. Change the root `contentStatus` from `placeholder` to `verified` only after all public content has been reviewed.
5. Replace `public/images/brand/placeholder-logo.svg` and update the configured file path and dimensions.
6. Replace `public/images/brand/placeholder-home-service-hero.webp`, or remove `homepage.hero.image` for a text-only hero.
7. Replace the placeholder homepage benefits, process steps, and trust items with verified, client-approved wording.
8. Remove placeholder services and FAQs rather than publishing generic sample wording.
9. Add only real projects and testimonials. Never adapt fictional examples into apparent customer claims.
10. Add ratings, review counts, credentials, guarantees, statistics, service areas, and years of experience only when the client verifies them.
11. Set production indexing to `true` only as part of the approved launch process.
12. Have the privacy policy and terms adapted to the client’s actual practices and reviewed appropriately; the repository copy is starter text, not legal advice.

Before launch, search the repository for placeholder markers:

```bash
npm run validate:content
```

Placeholder mode displays a prominent development banner. Production builds run
the same validation automatically and print a prominent warning while the root
status remains `placeholder`. Once `contentStatus` is changed to `verified`, any
remaining placeholder marker or reserved `example.com` value fails validation
and blocks the build. The script reports findings but never edits or overwrites
content.

## Secrets and integrations

Files under `src/content` are bundled application source and may be visible in the repository or generated site. They are appropriate for public identifiers and URLs, but never for secrets.

Do not store API keys, webhook signing secrets, private tokens, passwords, SMTP credentials, or other credentials in the content configuration. Keep secrets in deployment environment variables without a `NEXT_PUBLIC_` prefix. Add variable names with non-secret examples to `.env.example` when an integration is implemented.

Formspree is the default form endpoint. Production uses
`CONTACT_FORM_ENDPOINT`; local development submits only when an explicit
`CONTACT_FORM_TEST_ENDPOINT` is configured. See `docs/form-setup.md` before
enabling delivery or replacing the provider.

Public scheduling, map, and external form URLs may be stored in `IntegrationConfig` when the integration is intentionally enabled. Analytics provider selection and public identifiers use deployment environment variables so analytics can remain absent from the reusable content configuration. See `docs/analytics-guide.md` before enabling a provider. Server-side secrets used by any integration must remain in environment variables.

## Validating the configuration

`src/content/business.ts` uses both mechanisms below:

- `satisfies BusinessConfig` provides compile-time type checking without widening the content object's useful literal types.
- `validateBusinessConfig(...)` performs focused runtime checks and throws `BusinessConfigValidationError` with a list of actionable field errors.

The root layout imports the validated configuration for metadata, so validation runs during local development and production builds.

Run:

```bash
npm run validate:content
npm run lint
npm run typecheck
npm run build
```

Type checking catches missing or incorrectly typed properties. Starting the development server or running the production build executes runtime validation and fails with an `Invalid business configuration` message when required values or feature/content relationships are invalid.
