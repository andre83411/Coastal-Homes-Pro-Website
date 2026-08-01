# Testing guide

The starter uses a deliberately limited test stack. Browser journeys and page-level accessibility checks run in Playwright. Small, logic-focused tests use Node.js's built-in test runner with `tsx` as the TypeScript loader. No component-testing framework, DOM emulation library, or full unit-test framework is installed.

## Test tools

- **Playwright** runs Chromium end-to-end smoke tests against a local Next.js development server.
- **`@axe-core/playwright`** scans representative rendered pages for serious and critical WCAG-related violations.
- **Node.js test runner** covers meaningful framework-independent logic.
- **`tsx`** loads TypeScript test and source files for the Node.js test runner.
- **ESLint, TypeScript, and `next build`** remain separate required quality gates.

After `npm install`, install Playwright's pinned Chromium binary once:

```bash
npx playwright install chromium
```

CI environments should cache the Playwright browser directory when practical. If the CI image requires browser system libraries, use Playwright's documented installation command for that image.

## Commands

Run all automated tests:

```bash
npm test
```

Run the layers separately:

```bash
npm run test:unit
npm run test:e2e
```

Use a visible browser or Playwright Inspector while diagnosing a journey:

```bash
npm run test:e2e:headed
npm run test:e2e:debug
```

The complete repository verification sequence is:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## What is covered

The unit tests cover:

- Valid and invalid contact-form data, including conditional telephone and consent rules.
- Clear failure for malformed required business configuration.
- Canonical URL and title-template generation.
- Omission of unverified LocalBusiness structured data.
- Safe structured-data serialization.
- Sitemap generation for an indexable configuration, including enabled service routes and omission when indexing is disabled.
- HTTPS-only development form endpoint validation.

The Playwright smoke tests cover:

- Homepage rendering and desktop primary navigation.
- Services overview rendering.
- Every enabled, statically generated service route.
- Proper 404 behavior for unknown service slugs.
- Mobile-menu opening, Escape dismissal, focus restoration, and keyboard route activation.
- Valid E.164-style `tel:` destinations.
- Quote navigation to the enabled contact form.
- Native required-field validation, an accessible error summary, field errors, and invalid-state references.
- A complete development-mode submission intercepted and fulfilled inside Playwright. No external request is made.
- The custom not-found page and its recovery links.
- Valid placeholder sitemap XML and its expected non-indexable empty state.
- Absence of disabled project, service-area, testimonial, and navigation sections.
- Axe scans on the homepage, services overview, a generated service page, contact page, and custom not-found page. The automated acceptance threshold is no serious or critical violations.

The browser suite starts Next.js with a reserved fake HTTPS form endpoint. The valid-submission test intercepts that endpoint in the browser and returns a local success response. Tests must never replace it with a real client or provider endpoint.

## What is not covered

- Real Formspree, Basin, Resend, Postmark, CRM, scheduling, map, analytics, or review-platform behavior.
- External provider spam controls, rate limits, email delivery, webhook delivery, or provider dashboards.
- Production hosting, DNS, redirects, preview indexing, Search Console, or Bing Webmaster Tools.
- Lighthouse scores, Core Web Vitals, network throttling, or production image behavior.
- Every possible client configuration or branding palette.
- Visual-regression snapshots across browsers.
- Firefox, WebKit, real mobile browsers, screen readers, or assistive hardware.
- Legal correctness, business-claim accuracy, final alternative text, or final client content.
- Full WCAG conformance. Axe detects only a subset of accessibility problems.

## Manual form-delivery testing

Routine automation must not test a real provider. When a client-specific test endpoint has been explicitly configured and a real delivery is approved:

1. Use a provider test form or a dedicated nonproduction recipient.
2. Confirm the privacy notice and submitted fields match the provider configuration.
3. Submit ordinary fictional test data only. Never use payment information, credentials, government identifiers, health information, or real customer data.
4. Confirm the browser success state, provider dashboard receipt, notification delivery, reply-to behavior, and any webhook or CRM handoff.
5. Test provider validation, spam handling, failure messaging, and rate limits without attempting abusive traffic.
6. Remove or rotate the test endpoint after validation when it is no longer needed.
7. Repeat one controlled production-domain submission after launch with the client's approval.

See `docs/form-setup.md` for provider-specific setup and limitations.

## Supplementing automated accessibility tests

Automated axe scans are a regression guard, not an accessibility audit. Before launch, supplement them with:

- Complete keyboard-only traversal using Tab, Shift+Tab, Enter, Space, arrow keys, and Escape.
- Skip-link, mobile-dialog, route-focus, error-summary, and focus-visibility checks.
- VoiceOver on macOS and iOS, TalkBack on Android, and NVDA or another Windows screen reader.
- Browser zoom at 200%, text enlargement, 320 CSS-pixel reflow, orientation changes, and virtual-keyboard checks.
- Reduced-motion, forced-colors/high-contrast, color inversion, and final brand-palette review.
- Physical iOS and Android touch-target and mobile conversion-bar checks.
- Final alternative text, headings, link purpose, provider status announcements, and legal/content review.

Keep `docs/accessibility-review.md` current when accessibility behavior or limitations change. Do not claim WCAG conformance solely because the automated suite passes.
