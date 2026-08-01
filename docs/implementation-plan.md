# Reusable Local-Business Website Template — Implementation Plan

Approved July 31, 2026.

## Repository status

The repository is currently empty: `main` has no commits, tracked files, or application structure.

## Recommended architecture

Use Next.js 16.2.11 Active LTS (or the latest patched stable 16.2.x release available when implementation starts), React 19, strict TypeScript, the App Router, and Tailwind CSS 4.3. Next.js 16.3 is currently a preview/canary release and is not appropriate for this production starter.

Architecture principles:

- Use the App Router under `src/app`.
- Use React Server Components by default and Client Components only where browser state is necessary, such as the mobile menu.
- Statically generate all marketing pages and service-detail routes.
- Use Tailwind CSS with CSS custom properties for client-specific design tokens.
- Use `next/image` and `next/font` for optimized media and fonts.
- Use ESLint with the current Next.js-compatible flat configuration.
- Use npm unless another package manager is explicitly selected.
- Avoid component frameworks, global state libraries, animation libraries, CMS SDKs, and form libraries initially.
- Keep the normal Next.js production build by default. This preserves image optimization and an easy path to route handlers while still prerendering the marketing pages. Enable strict `output: "export"` only when the selected form and image strategy support it.

References:

- [Next.js installation guidance](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js release and security updates](https://nextjs.org/blog)
- [Tailwind CSS 4.3](https://tailwindcss.com/blog/tailwindcss-v4-3)

## Proposed folder structure

```text
.
├── docs/
│   ├── implementation-plan.md
│   └── client-customization.md
├── public/
│   ├── images/
│   │   ├── brand/
│   │   ├── services/
│   │   ├── projects/
│   │   └── team/
│   ├── favicon.ico
│   └── site.webmanifest
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── contact/
│   │   │   ├── page.tsx
│   │   │   └── thank-you/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── service-areas/page.tsx
│   │   ├── services/
│   │   │   ├── [slug]/page.tsx
│   │   │   └── page.tsx
│   │   ├── terms/page.tsx
│   │   ├── error.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── icon.png
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.jpg
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── forms/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── content/
│   │   ├── business.ts
│   │   ├── faqs.ts
│   │   ├── projects.ts
│   │   ├── services.ts
│   │   └── testimonials.ts
│   ├── lib/
│   │   ├── metadata.ts
│   │   ├── structured-data.ts
│   │   └── utils.ts
│   └── types/business.ts
├── .env.example
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

Empty optional directories should be omitted until needed.

## Page list

- `/` — conversion-focused homepage.
- `/services` — complete service overview.
- `/services/[slug]` — statically generated service-detail pages.
- `/about` — company story, credentials, process, and differentiators.
- `/projects` — optional portfolio or before-and-after gallery.
- `/service-areas` — towns, counties, or neighborhoods served.
- `/contact` — quote or appointment request form and contact details.
- `/contact/thank-you` — confirmation and next steps.
- `/privacy` — privacy policy.
- `/terms` — optional website terms.
- Custom 404 and error states.

Projects, service areas, testimonials, emergency service, financing, and scheduling sections must disappear cleanly when their content is disabled or absent. Do not automatically generate thin, repetitive city pages; individual location pages should only be added when each contains useful local content.

## Reusable component list

Layout:

- `SiteHeader`
- `DesktopNavigation`
- `MobileNavigation`
- `SiteFooter`
- `AnnouncementBar`
- `Container`
- `Section`

Conversion and content sections:

- `Hero`
- `TrustBar`
- `ServiceGrid`
- `ServiceCard`
- `BenefitsSection`
- `ProcessSteps`
- `ProjectGallery`
- `BeforeAfterCard`
- `TestimonialSection`
- `ServiceAreaSection`
- `FaqSection`
- `ContactSection`
- `CallToAction`
- `EmergencyServiceBanner`

UI primitives:

- `ButtonLink`
- `Heading`
- `Badge`
- `IconText`
- `Breadcrumbs`
- `ResponsiveImage`
- `SkipLink`

Forms and SEO:

- `ContactForm`
- `FormField`
- `FormStatus`
- `LocalBusinessJsonLd`
- `ServiceJsonLd`
- `BreadcrumbJsonLd`

Components must consume typed data through props and must not contain client names, phone numbers, locations, or service copy directly.

## Central business configuration

Create a typed `businessConfig` object in `src/content/business.ts`; its interface belongs in `src/types/business.ts`.

```ts
type BusinessConfig = {
  identity: {
    name: string
    legalName?: string
    tagline: string
    description: string
    logo: ImageAsset
  }
  contact: {
    phone: string
    phoneDisplay: string
    email: string
    address?: PostalAddress
    preferredContactMethod?: "phone" | "email" | "form"
  }
  hours: BusinessHours[]
  serviceAreas: ServiceArea[]
  credentials: {
    license?: string
    insured?: boolean
    bonded?: boolean
    associations?: string[]
  }
  branding: {
    primaryColor: string
    secondaryColor: string
    accentColor: string
    headingFont?: string
    bodyFont?: string
  }
  social: {
    facebook?: string
    instagram?: string
    linkedin?: string
    youtube?: string
    nextdoor?: string
  }
  reputation: {
    averageRating?: number
    reviewCount?: number
    reviewUrl?: string
  }
  features: {
    showProjects: boolean
    showTestimonials: boolean
    showServiceAreas: boolean
    showEmergencyBanner: boolean
    showFinancing: boolean
    showScheduling: boolean
  }
  seo: {
    siteUrl: string
    defaultTitle: string
    titleTemplate: string
    defaultDescription: string
    locale: string
  }
  integrations: {
    formEndpoint?: string
    analyticsId?: string
    schedulingUrl?: string
    mapEmbedUrl?: string
  }
}
```

Keep services, FAQs, projects, and testimonials in separate typed modules so the central file remains readable. Configuration should fail clearly during development when required values are missing. Secrets must use environment variables rather than this object.

## Content-management approach

Use repository-managed, typed TypeScript content initially rather than a CMS.

This provides compile-time validation, static rendering, Git-reviewable content, no runtime CMS dependency, and simple duplication for new clients. Most client customization should be limited to `src/content/*`, `public/images/*`, branding tokens in `src/app/globals.css`, environment variables, and policy text.

Create `docs/client-customization.md` during implementation as the handoff checklist. Add a headless CMS only when nontechnical staff need frequent editing. Sanity, Contentful, or a Git-backed CMS are possible later integrations, not starter dependencies.

## Contact-form approach

Use a progressively enhanced HTML form posted to an external form-delivery provider such as Formspree or Basin.

Planned fields:

- Name
- Email
- Phone
- Service requested
- Service location or ZIP code
- Preferred contact method
- Project description
- Optional consent checkbox

Requirements:

- Provider/server-side validation.
- Honeypot field.
- Provider rate limiting and spam filtering.
- Strict input length limits.
- No sensitive or payment information.
- Accessible labels, instructions, errors, and success feedback.
- Privacy notice beside submission.
- A success flow that works without client-side JavaScript.

A static frontend cannot securely deliver email itself. Never expose an email API secret to the browser. If a client needs branded email or CRM integration, use a Next.js Route Handler or Server Action with Resend/Postmark, server-side secrets, validation, abuse controls, logging, and monitoring.

## Image-management approach

- Store client-owned images in organized `public/images` directories.
- Use `next/image` with explicit dimensions or aspect ratios.
- Prefer optimized AVIF or WebP delivery.
- Keep high-quality source originals outside the production bundle when appropriate.
- Define typed `ImageAsset` records with source, alt text, dimensions, and optional focal-point data.
- Use descriptive filenames.
- Require useful alt text for informative images and empty alt text for decorative images.
- Avoid large background images on mobile.
- Preload only the actual Largest Contentful Paint image.
- Document recommended source sizes and compression targets.
- Use local placeholders rather than hotlinking stock-photo URLs.

An image CDN such as Cloudinary is optional and only needed for client uploads, extensive transformations, or a large media library.

## SEO approach

Use the App Router Metadata API and metadata file conventions:

- Unique titles and descriptions for every indexable route.
- Canonical URLs derived from the configured production domain.
- Open Graph and social-sharing metadata.
- Generated `sitemap.xml` and environment-aware `robots.txt`.
- Preview deployments marked noindex.
- LocalBusiness JSON-LD with the most specific applicable subtype.
- Service and Breadcrumb structured data where appropriate.
- Consistent name, address, and phone information.
- Semantic headings, landmarks, navigation, and internal linking.
- Useful service-area content without keyword stuffing.
- Visible business hours, credentials, services, and trust signals.
- Search Console and Bing Webmaster Tools in the launch checklist.
- Structured data that reflects visible content only.
- No invented reviews, ratings, licenses, awards, addresses, or service areas.

References:

- [Next.js metadata conventions](https://nextjs.org/docs/app/api-reference/file-conventions/metadata)
- [Next.js sitemap documentation](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)

Local SEO also depends on external work such as Google Business Profile, directory consistency, genuine reviews, local citations, and search-engine webmaster tools.

## Accessibility and responsive design

Target WCAG 2.2 AA:

- Semantic HTML and correct landmarks.
- Keyboard-accessible navigation and controls.
- Visible focus indicators and a skip-navigation link.
- Proper form labels, instructions, errors, and status announcements.
- Sufficient color contrast.
- Mobile-friendly touch targets.
- Reduced-motion support.
- No autoplaying media.
- Responsive layouts from narrow mobile screens upward.
- No essential information conveyed only by color or imagery.
- Valid `tel:` links for mobile call actions.
- Manual keyboard and screen-reader smoke testing.

## Performance and maintainability

- Use static Server Components wherever possible.
- Minimize client-side JavaScript.
- Do not fetch static business content in the browser.
- Optimize fonts and images.
- Avoid autoplay video, oversized carousels, and initial-load third-party embeds.
- Lazy-load maps, videos, review widgets, and scheduling tools behind a placeholder or user action.
- Target Lighthouse scores of at least 90 for Performance and 95 for Accessibility, Best Practices, and SEO on representative mobile runs.
- Target good Core Web Vitals: LCP below 2.5 seconds, INP below 200 ms, and CLS below 0.1 at the 75th percentile.
- Keep components small, data-driven, and strictly typed.
- Avoid duplicated page content.
- Add dependencies only when their value outweighs their maintenance and security costs.

## Security approach

- Store secrets in deployment environment variables.
- Include placeholders only in `.env.example`.
- Never place secrets in `NEXT_PUBLIC_*` variables.
- Validate and constrain form inputs at the trusted boundary.
- Rely on React escaping and avoid `dangerouslySetInnerHTML`.
- Minimize third-party scripts.
- Add content-type, framing, referrer, permissions, and other appropriate security headers.
- Build a Content Security Policy around the providers actually selected.
- Keep Next.js and dependencies on patched stable versions.
- Run dependency audits in CI and assess findings by actual impact.
- Do not collect sensitive personal data.
- Start with honeypot and rate limiting; add an accessible challenge such as Turnstile only if abuse warrants it.

## External-provider requirements

| Feature | External provider required? | Recommended approach |
|---|---:|---|
| Form-to-email delivery | Yes | Formspree/Basin initially; Resend/Postmark with a server endpoint if needed |
| Analytics | Optional | Privacy-friendly provider or GA4; none by default |
| Maps | Optional | Link to Google/Apple Maps; lazy-load an embed only if useful |
| Scheduling | Optional | Calendly, Square, Jobber, Housecall Pro, or the client's chosen service |
| CMS | No initially | Typed repository content; add a CMS only for an editor workflow |
| Image CDN | No initially | Local images and `next/image`; add Cloudinary or a CMS CDN if needed |
| Review widget | Optional | Prefer curated attributable content and link to the source platform |
| CRM integration | Optional | Provider webhook, Zapier/Make, or a custom server endpoint |
| Spam protection | Usually provider-backed | Honeypot and rate limits first; Turnstile only if abuse warrants it |
| Hosting | Yes | Vercel recommended; preserve compatibility with other Next.js hosts |
| Domain and DNS | Yes | Client registrar and DNS provider |
| Search monitoring | Recommended | Google Search Console and Bing Webmaster Tools |
| Error monitoring | Optional | Sentry or platform monitoring if server behavior is added |

Keep optional integrations isolated behind configuration and documented environment variables.

## Testing approach

Automated checks:

- TypeScript type checking.
- ESLint.
- Production `next build`.
- Unit tests only for meaningful logic such as configuration validation, metadata generation, or form validation.
- Playwright smoke tests covering page load, navigation, generated service pages, mobile navigation, contact links, form validation and states, and the custom 404.
- `@axe-core/playwright` scans on representative pages.
- Link and sitemap validation.
- Lighthouse CI on representative routes if it is sufficiently stable in CI.

Manual checks:

- Keyboard-only navigation.
- VoiceOver or equivalent screen-reader smoke test.
- Mobile and desktop viewport review.
- Real-device checks where practical.
- Production form delivery.
- Metadata and structured-data review.
- Social sharing preview.
- Search indexing controls.
- Performance with production assets.

Do not add a full unit-testing framework solely to test static markup.

## Deployment approach

Deploy through Vercel connected to GitHub:

1. Pull requests receive preview deployments.
2. `main` deploys to production after checks pass.
3. Configure preview and production environment variables separately.
4. Prevent indexing of preview domains.
5. Configure the custom domain and redirects after client approval.
6. Verify form delivery, canonical URLs, analytics consent, and Search Console after launch.
7. Apply dependency updates periodically and prioritize security patches.

Keep the architecture portable. If a client requests Cloudflare Pages, Netlify, or another static host, evaluate strict static export compatibility after selecting the form and image strategies.

- [Next.js static export guidance](https://nextjs.org/docs/pages/guides/static-exports)

## Definition of done

The starter is complete when:

- It uses a patched stable Next.js 16.2 release, React 19, strict TypeScript, App Router, and Tailwind CSS 4.3.
- All planned pages render correctly from typed client configuration.
- A new business can be configured without editing page-component markup.
- Optional sections disappear cleanly when disabled.
- Service pages are statically generated from service content.
- No unintentional client-specific placeholder content remains.
- The site is responsive across supported mobile and desktop sizes.
- Core navigation and forms are keyboard accessible.
- Representative pages have no serious or critical automated accessibility violations.
- Production build, lint, type checking, and end-to-end smoke tests pass.
- Images use correct dimensions, optimization, and alt-text treatment.
- Metadata, canonicals, sitemap, robots rules, Open Graph assets, and structured data are correct.
- The contact form is validated, spam-resistant, and confirmed to deliver successfully.
- Secrets remain server-side or with the selected provider.
- Security headers are configured and third-party origins are restricted.
- Representative pages meet the stated Lighthouse targets under production conditions.
- Preview and production deployments work.
- Configuration, integrations, customization, deployment, and launch verification are documented.
- The starter contains no fabricated business claims, reviews, credentials, or locations.
