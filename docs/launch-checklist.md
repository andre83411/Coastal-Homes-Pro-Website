# Client website launch checklist

Complete this checklist with final client content on the intended production hosting. Passing local checks does not by itself authorize launch.

## Content and placeholder status

- [ ] Client-facing content has been approved by an authorized representative.
- [ ] `npm run validate:content` passes with `contentStatus: "verified"`.
- [ ] No `[PLACEHOLDER]`, `isPlaceholder: true`, `example.com`, sample telephone number, or sample service remains.
- [ ] Business name, legal name, telephone, email, domain, hours, and service areas are consistent throughout the site.
- [ ] Services, project examples, credentials, guarantees, statistics, ratings, and testimonials are real and substantiated.
- [ ] Empty optional sections are disabled and absent without blank headings or navigation links.
- [ ] Announcement, emergency, financing, scheduling, project, testimonial, service-area, and review features show only when deliberately enabled.

## Domain, hosting, and ownership

- [ ] The client controls the domain registrar and hosting accounts.
- [ ] No passwords, API keys, recovery codes, or private tokens are stored in the repository or handoff documents.
- [ ] Production and preview environment values are configured separately.
- [ ] DNS changes and the production deployment have an authorized approver.
- [ ] HTTPS works and the preferred domain redirects consistently.
- [ ] Production canonical URLs use the configured domain, not a preview URL.
- [ ] Preview deployments remain non-indexable.
- [ ] Renewal, billing, security, form, and hosting notifications go to maintained client-owned contacts.

## Forms and customer contact

- [ ] `CONTACT_FORM_ENDPOINT` points to the client's approved production form.
- [ ] Test endpoints are separate from production delivery.
- [ ] One explicitly approved real test confirms browser success, provider receipt, notification delivery, and reply-to behavior.
- [ ] Provider spam controls, rate limits, retention, and failure handling are understood.
- [ ] Telephone links call the correct number and email links address the correct mailbox.
- [ ] The form requests no sensitive or payment information.
- [ ] The privacy notice accurately describes form processing and providers.

## Analytics and optional integrations

- [ ] Analytics remains disabled unless the client approved a provider and privacy approach.
- [ ] Analytics identifiers belong to the client and contain no secret key.
- [ ] Consent behavior and disclosures have been reviewed for the applicable jurisdiction and configuration.
- [ ] Conversion events send no names, telephone numbers, email addresses, locations, descriptions, or other personal information.
- [ ] Scheduling, maps, Google Business Profile, social, and review links open the correct public destinations.
- [ ] Heavy maps or widgets use a link, lazy loading, or accessible click-to-load treatment.
- [ ] No unused integration script loads.

## Images and visual presentation

- [ ] Placeholder logos and photographs have been replaced or intentionally removed.
- [ ] The client owns or has permission to publish every image.
- [ ] Informative images have useful alternative text; decorative images have empty alternative text.
- [ ] Image dimensions, focal points, formats, compression, and responsive `sizes` are correct.
- [ ] Hero priority matches the actual mobile and desktop LCP candidate.
- [ ] Final brand colors meet contrast requirements in default, hover, focus, error, and inverse states.
- [ ] Mobile, tablet, laptop, and large-desktop layouts have been reviewed with final content.

## Accessibility

- [ ] Lint, type checking, unit tests, Playwright tests, and axe scans pass.
- [ ] Keyboard-only navigation is complete and logical.
- [ ] Skip navigation, visible focus, mobile-menu focus, Escape dismissal, and route focus work.
- [ ] The quote form announces labels, required states, errors, status, success, and failure appropriately.
- [ ] VoiceOver, TalkBack, and a Windows screen reader receive representative real-device testing.
- [ ] Reflow at 320 CSS pixels, 200% zoom, text enlargement, reduced motion, and forced colors is reviewed.
- [ ] Mobile touch targets and the conversion bar work on physical iOS and Android devices.
- [ ] No claim of WCAG conformance is made solely from automated tests.

## SEO and local search

- [ ] Production indexing is deliberately enabled only after all launch checks pass.
- [ ] Titles, descriptions, canonicals, Open Graph data, icons, and social previews use final content.
- [ ] `robots.txt` and `sitemap.xml` resolve on the production domain.
- [ ] The sitemap contains only enabled, indexable routes and known service slugs.
- [ ] LocalBusiness and Service structured data matches visible verified content.
- [ ] No address, coordinates, rating, review count, price, credential, or service area is invented.
- [ ] Google Business Profile uses consistent public business information and links to the final site.
- [ ] Google Search Console and Bing Webmaster Tools are configured and the sitemap is submitted.
- [ ] No thin city pages or keyword-stuffed service-area content has been added.

## Legal and privacy

- [ ] Starter privacy and terms text has been replaced or adapted to actual practices.
- [ ] Policies identify the providers and data flows actually enabled.
- [ ] The approved review date is visible.
- [ ] Appropriate qualified review has been completed for the client's jurisdiction and business.
- [ ] The site does not describe starter legal copy as legal advice.
- [ ] Cookie or consent controls, if required, do not obscure content, forms, or mobile actions.

## Performance and security

- [ ] The production build succeeds on the supported Node.js version.
- [ ] Representative mobile Lighthouse runs are completed against production with final images and integrations.
- [ ] LCP, INP, and CLS are reviewed as measurements rather than assumed from local timings.
- [ ] No autoplay media, unnecessary client fetching, or unused third-party script exists.
- [ ] Security headers and provider origins match the actual deployment.
- [ ] Secrets remain in server-side deployment environment values and never use a `NEXT_PUBLIC_` prefix.
- [ ] Dependency audit findings are reviewed without applying unsafe forced downgrades.
- [ ] Error pages, 404 behavior, redirects, form failures, and offline/slow-network behavior are checked.

## Final commands

Run from a clean checkout with the intended production environment:

```bash
npm ci
npm run validate:content
npm run lint
npm run typecheck
npm test
npm run build
```

## Approval and handoff

- [ ] Content approval recorded by:
- [ ] Legal/privacy approval recorded by:
- [ ] Technical launch approval recorded by:
- [ ] Launch date and time:
- [ ] Rollback owner and procedure:
- [ ] Client receives repository, hosting, domain, provider, renewal, and maintenance documentation.
- [ ] Credentials are transferred only through an approved secure credential-sharing method, never through this repository or questionnaire.
