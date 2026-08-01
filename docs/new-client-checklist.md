# New-client setup checklist

Use this checklist for each client copy of the reusable starter. It is intentionally manual: every content change stays visible in Git, nothing overwrites client work, and TypeScript validates the shape of the configuration.

Do not edit reusable page components for ordinary client customization. A normal client setup should be limited to `src/content`, `public/images`, environment values, and reviewed legal text.

## 1. Create a safe working copy

- [ ] Create a client-specific repository or branch from the clean reusable starter.
- [ ] Keep the reusable starter available separately so client wording is not copied back into the base template.
- [ ] Install the supported Node.js version and run `npm install`.
- [ ] Copy `.env.example` to `.env.local`. Do not commit `.env.local`.
- [ ] Run `npm run validate:content` and confirm placeholder mode is reported.
- [ ] Start `npm run dev` and confirm the yellow placeholder-mode warning is visible. It also remains visible in accidental placeholder production builds.

The validator only reads content. It never generates, replaces, or overwrites client files.

## 2. Collect and approve client information

- [ ] Send `docs/content-collection-questionnaire.md` to the client through an approved document or project-management channel.
- [ ] Tell the client not to send passwords, API keys, private tokens, payment information, government identifiers, or sensitive personal information.
- [ ] Identify who is authorized to approve business claims, images, reviews, credentials, and launch settings.
- [ ] Record unanswered or unverified items as absent. Never guess.

## 3. Configure business identity and contact details

Edit `src/content/business.ts`:

- [ ] Replace the official business name, legal name when applicable, tagline, short description, and long description.
- [ ] Replace the E.164 telephone value, display telephone value, public email, website URL, and preferred contact method.
- [ ] Add a physical address only when it is accurate and intended to be public.
- [ ] Configure business hours, including explicitly closed days.
- [ ] Replace the production domain in both `contact.websiteUrl` and `seo.siteUrl`.
- [ ] Select the most specific accurate LocalBusiness schema type and the correct service-area, storefront, or hybrid location model.

## 4. Configure branding and images

- [ ] Replace files under `public/images/brand` with client-owned or properly licensed logo, favicon, social-sharing, and hero assets.
- [ ] Put service, project, and team images in their matching `public/images` folders.
- [ ] Update every `ImageAsset` path, width, height, and alternative text.
- [ ] Set `isPlaceholder: false` only after an image is approved.
- [ ] Replace primary, secondary, accent, background, text, and link colors in `businessConfig.branding`.
- [ ] Verify contrast after changing colors; do not rely on the sample palette's audit.
- [ ] Follow `docs/image-guide.md` for dimensions, formats, compression, naming, and alternative text.

## 5. Configure services and service areas

Edit `src/content/services.ts`:

- [ ] Remove sample services rather than adapting them into unsupported claims.
- [ ] Add each real service with a unique lowercase slug, category, short description, detailed description, real common tasks, benefits, and optional image.
- [ ] Set `enabled: false` for services that should remain drafted but unpublished.
- [ ] Update `featuredServiceSlugs` in `src/content/business.ts` to include only enabled services.

Edit `businessConfig.serviceAreas`:

- [ ] Add only verified towns, counties, neighborhoods, or coverage regions.
- [ ] Enable `showServiceAreas` only when the array contains useful content.
- [ ] Do not generate thin city pages or keyword-stuffed location lists.

## 6. Configure people, credentials, and trust content

Edit `src/content/business.ts`, `src/content/home.ts`, and `src/content/pages.ts`:

- [ ] Add approved owner and team names, roles, biographies, and images.
- [ ] Add license, insurance, and bonding wording exactly as approved.
- [ ] Add certifications and associations only when current and verifiable.
- [ ] Add guarantees and statistics only when the client can substantiate them.
- [ ] Replace homepage trust items, benefits, process steps, calls to action, and page introductions.
- [ ] Keep missing optional fields and arrays empty rather than inventing content.

## 7. Configure projects, testimonials, reviews, and social links

- [ ] Add real, client-approved work to `src/content/projects.ts` with accurate descriptions, locations, service references, images, and dates where permitted.
- [ ] Add only genuine, attributable, approved testimonials to `src/content/testimonials.ts`.
- [ ] Configure a real review-platform URL and real rating/count only when verified and displayed consistently.
- [ ] Add public social profile URLs to `businessConfig.social`.
- [ ] Leave arrays empty and feature flags false when content is unavailable.

## 8. Configure optional features

Use `businessConfig.features` in `src/content/business.ts`:

- [ ] `showProjects` requires real project content.
- [ ] `showTestimonials` requires approved testimonials.
- [ ] `showServiceAreas` requires configured areas.
- [ ] `showEmergencyBanner` requires verified emergency-service availability.
- [ ] `showFinancing` requires verified financing availability and wording.
- [ ] `showScheduling` requires a public scheduling URL.
- [ ] `showAnnouncementBar` requires useful announcement text.
- [ ] Keep optional features false when they are not needed.

Components check both the flag and the related content, so disabled or empty optional sections disappear without blank headings or gaps.

## 9. Configure form, analytics, and scheduling

- [ ] Follow `docs/form-setup.md` and create a client-specific Formspree endpoint or approved replacement.
- [ ] Put `CONTACT_FORM_ENDPOINT` in the deployment environment, not source content.
- [ ] Use a separate `CONTACT_FORM_TEST_ENDPOINT` only for deliberate nonproduction testing.
- [ ] Confirm the public form recipient with the client; do not request their mailbox password.
- [ ] Keep analytics disabled unless the client approves a provider, privacy approach, and consent behavior.
- [ ] Follow `docs/analytics-guide.md` for provider environment values and testing.
- [ ] Add only a public scheduling URL. Never request scheduling-account credentials.
- [ ] Prefer normal links over heavy embedded widgets.

## 10. Review legal and privacy content

- [ ] Replace the starter text in `src/content/legal.ts` with text matching the client's actual site, providers, retention, inquiry process, and jurisdiction.
- [ ] Record the approved review date.
- [ ] Obtain qualified review appropriate to the client. The starter is not legal advice.
- [ ] Confirm the privacy policy covers the configured form, analytics, hosting, scheduling, map, and any other enabled providers.

## 11. Clear placeholder mode safely

- [ ] Replace every `[PLACEHOLDER]` string.
- [ ] Change every approved item's `isPlaceholder` value to `false`.
- [ ] Remove unused placeholder objects and sample services.
- [ ] Run `npm run validate:content` until the findings are understood and cleared.
- [ ] Change root `contentStatus` to `verified` only after the client-facing content has been approved.
- [ ] Run `npm run validate:content` again. Verified mode fails if placeholder markers or reserved `example.com` values remain.

## 12. Verify and hand off

- [ ] Run `npm run lint`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm test`.
- [ ] Run `npm run build` and review any placeholder or integration warnings.
- [ ] Inspect mobile and desktop layouts with final content and images.
- [ ] Complete `docs/launch-checklist.md` before enabling indexing or connecting the production domain.
- [ ] Document every integration, environment value, hosting choice, and client-specific limitation.
