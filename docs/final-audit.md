# Final reusable-base audit

Audit date: July 31, 2026

This audit covers the repository-managed source, configuration, tests, public assets, and documentation. Generated dependencies and build/test output (`node_modules`, `.next`, Playwright output) were verified through their tools rather than reviewed as authored source.

## Outcome

The reusable base conforms to the approved architecture and passes its automated quality gates after the fixes listed below. It is intentionally **not a finished client site and is not production-ready for a client launch**. Placeholder business content, placeholder media, starter legal text, the production domain, provider configuration, and launch-specific review remain blockers.

## Prioritized audit

### High priority

- **Placeholder safety and indexing — pass for the reusable base.** `contentStatus` is `placeholder`; 113 placeholder/reserved-value findings are reported; pages emit `noindex, nofollow`; `robots.txt` blocks crawling; the sitemap is empty; JSON-LD is suppressed; and a prominent placeholder warning now remains visible in development and accidental production placeholder builds.
- **Claims and client data — pass.** Projects and testimonials are intentionally empty. Ratings, review count, credentials, associations, guarantees, statistics, address, service areas, emergency service, and financing are absent or disabled. No fabricated review, rating, license, insurance, bonding, credential, location, project, urgency, or superiority claim was found.
- **Form delivery safety — pass.** With no nonproduction test endpoint, the form explicitly says that no message will be delivered and disables submission. Routine tests use a reserved fake HTTPS endpoint intercepted locally; they make no real provider submission. Production and preview endpoint selection is isolated and validated.
- **Secrets — pass.** The repository scan found no recognized API key, token, private-key, or `NEXT_PUBLIC_` secret pattern. `.env*` is ignored except `.env.example`; the example contains only empty public endpoint/identifier settings. No upload path exists.
- **Broken route risk — fixed.** Enabling the reserved reviews-page flag previously created a `/reviews` navigation link although no route exists. The link was removed and validation now rejects the reserved flag until a reviewed route is implemented.
- **Test execution — fixed.** The unit-test script used a recursive glob that Node did not resolve in this shell, so the documented full test command failed. It now targets the actual unit-test directory and runs successfully.

### Medium priority

- **Architecture — pass.** The project uses Next.js 16.2.12, React 19.2.8, the App Router under `src/app`, strict TypeScript, Tailwind CSS 4.3.3, npm, flat ESLint configuration, and Turbopack. Marketing and enabled service pages are prerendered; no strict static export is enabled.
- **Server/client boundaries — pass.** Server Components are the default. Six source files are client components: the mobile and desktop active-navigation controls, contact form and form status, optional analytics loader, and required error boundary. No large marketing section is client-rendered and static content is not client-fetched.
- **Configuration-driven rendering — improved.** Reusable components do not contain client business names, phone numbers, email addresses, testimonials, credentials, or service-area claims. Header and mobile quote labels now use the typed CTA configuration. Featured services require an enabled service. Emergency-service and financing flags now have guarded, factual trust-bar output when their paired availability values are true.
- **Optional content — pass.** Projects, service areas, testimonials/review callout, scheduling, map, announcement, contact form, address, social links, credentials, and images check both feature state and usable content. Disabled or empty content returns no blank heading or layout shell. The reserved reviews-page flag fails clearly rather than producing an incomplete section.
- **Services and not found — pass.** Enabled service slugs feed `generateStaticParams`; `dynamicParams` is disabled; unknown service slugs return HTTP 404 with the custom not-found experience. Disabled services are excluded from static generation, links, and the sitemap.
- **Sitemap isolation — fixed.** `createSitemap(config, ...)` previously generated URLs through the global configuration instead of its supplied configuration. It now uses the passed production site URL; a unit test verifies this behavior.
- **Images and layout stability — fixed.** The typed hero/about image dimensions now match the actual 1821×864 WebP asset. Non-LCP about-page media no longer receives priority. Local assets use `next/image`; below-the-fold media remains lazy; no hotlinked image was found.
- **Accessibility — pass with launch limitations.** Semantic landmarks, skip navigation, heading structure, visible focus, touch sizing, breadcrumbs, native dialog semantics, Escape dismissal, focus restoration, reduced motion, form labels/errors/status, alternative text rules, and reflow were reviewed. Representative axe scans found no serious or critical violations. This is not a WCAG conformance claim; real screen-reader, browser, zoom, forced-color, and physical-device testing remains required with final content and colors.
- **Visual consistency and responsiveness — pass.** The mobile-first token system is consistent and restrained. Browser review at a 390×844 mobile override and a 1440×900 desktop override showed no horizontal overflow, obscured form controls, fixed conversion-bar collision, or layout break. The placeholder warning is deliberately visually prominent.
- **Performance — pass for base design, dependent on final client inputs.** Pages remain mostly static Server Components, client code is isolated, analytics is disabled, optional maps are lazy, images reserve space, and only the likely homepage LCP image is prioritized. The production build prerendered all current routes. Final Lighthouse/Core Web Vitals measurements still depend on production hosting, final media, fonts, and integrations.
- **Metadata and local SEO — pass for placeholder mode.** Representative homepage and service metadata had unique titles/descriptions, configured production canonicals, and `noindex, nofollow`. Preview/indexability logic blocks unverified content and recognized previews. Enabled service routes are the only dynamic routes eligible for a verified sitemap. Thin city pages are not generated.
- **Structured data — pass.** Placeholder mode emitted no JSON-LD. Unit coverage verifies LocalBusiness and Service generation in a representative verified configuration while omitting absent address, rating, review count, and coordinates. FAQ markup is suppressed for placeholder FAQ content. No rich-result eligibility is promised.
- **Security — pass for current provider-free base.** Dependency audit found zero known vulnerabilities. Security headers include framing/object/base restrictions, HSTS, content-type protection, referrer policy, permissions policy, and removed framework disclosure. React escaping is used; structured JSON is escaped; no `dangerouslySetInnerHTML`, insecure upload, immediate third-party map, or enabled analytics script was found. CSP intentionally remains a tested baseline rather than a brittle provider-specific allowlist.
- **Vercel readiness — pass for a starter, not a deployment.** The build succeeds using the supported Node runtime; preview detection controls indexing and production form selection; canonicals use the configured production URL; image optimization remains enabled; source maps are disabled; custom-domain, environment, rollback, and portability guidance exists. No deployment was performed.
- **Client customization and maintainability — pass.** Normal client work is concentrated in `src/content`, `public/images`, environment values, and reviewed legal text. Shared types and runtime validation enforce the content contract. Documentation covers setup, images, forms, analytics, SEO, deployment, security, testing, maintenance, collection, launch, and nontechnical/developer/provider responsibilities.

## Problems fixed

1. Removed the latent navigation link to an unimplemented reviews route and added a validation failure for the reserved flag.
2. Repaired the unit-test npm script so all unit tests actually run.
3. Made sitemap generation honor the configuration argument's site URL.
4. Replaced hard-coded reusable-layout quote labels with typed CTA labels.
5. Required featured homepage service matches to remain enabled.
6. Corrected placeholder hero image intrinsic dimensions from 1824×1024 to 1821×864.
7. Removed unnecessary priority loading from the below-intro about image.
8. Kept the placeholder warning visible in accidental production placeholder builds.
9. Made configured emergency-service and financing flags render guarded factual information.
10. Added regression coverage for the reviews flag, custom sitemap origin, verified structured-data omissions, broken internal links, and browser console/page errors.
11. Updated customization documentation to describe the reserved reviews flag and persistent placeholder warning.

## Commands run and actual results

Commands using npm quality gates were rerun with the bundled Node.js 24.14.0 runtime because the host shell's Node.js 20.3.1 is below Next.js 16.2.12's required Node.js 20.9 minimum.

| Command or check | Result |
| --- | --- |
| Repository inventory with `rg --files`, targeted `rg`, `sed`, `file`, and Git status | Authored source, docs, tests, config, and public assets inspected; no prior commit existed and all repository files were initially untracked. |
| `npm ci` | Installed 362 packages successfully. Host Node 20.3.1 produced expected engine warnings; later checks used Node 24.14.0. |
| `npm ls --depth=0` | Exit 0; expected direct packages resolved. Two optional Sharp runtime packages were reported as extraneous by npm 9's tree display, without an install, build, or audit failure. |
| `npm audit --audit-level=low` | Initial sandbox attempt could not resolve the registry; approved registry access then completed with **0 vulnerabilities**. |
| `npm run validate:content` | Exit 0 in intentional placeholder mode; **113** placeholder/reserved-value findings; indexing remains disabled. |
| `npm run lint` | Exit 0, no findings. |
| `npm run typecheck` | Exit 0, no TypeScript errors. |
| First `npm run test:unit` | Failed because the old `tests/unit/**/*.test.ts` argument was unresolved; script fixed. |
| Final `npm run test:unit` | Exit 0; **13 tests passed**. |
| First `npm run test:e2e` | Local server bind was blocked by the sandbox (`EPERM`), not by application code. |
| Interim final `npm run test:e2e` | The manual-review server was still active; Playwright correctly refused to start a second Next.js development instance. The review server was stopped and the suite was rerun. |
| Approved `npm run test:e2e` | Exit 0; **17 Chromium tests passed**, including navigation, services, 404, menu keyboard behavior, form behavior, headers, internal links, console/page errors, and axe scans. |
| First `npm run build` | Turbopack's internal local process was blocked by the sandbox (`EPERM`). |
| Approved `npm run build` | Exit 0; Next.js 16.2.12 compiled and generated **18 static/SSG routes**. Placeholder production warning remained visible in output. |
| Placeholder scan | Confirmed intentional markers across content and docs; validator is the authoritative count (113 findings). |
| Secret-pattern scan | No recognized committed key, token, private-key, or public-secret pattern found. |
| Client-boundary scan | Six justified `"use client"` files; no client directive in marketing section components. |
| Upload/XSS/integration scan | No file input or upload route; no `dangerouslySetInnerHTML`; optional lazy map iframe only; no enabled analytics. |
| In-app browser, mobile 390×844 and desktop 1440×900 | No horizontal overflow or console errors; placeholder warning, responsive navigation, CTAs, hero image, and content reflow inspected visually. |
| Mobile-menu manual review | Dialog opened with close-button focus; Escape closed it; body scrolling restored; focus returned to the menu button. |
| Quote-form development review | Explicit no-delivery alert visible; submit control disabled without a test endpoint; no network submission attempted. |
| Keyboard review | Focus-management states were verified in the menu and automated journey. The in-app browser's synthetic top-level Tab did not advance from `body`, so a complete physical-browser Tab/Shift+Tab pass remains a launch check. |
| Metadata review | Homepage canonical `https://example.com`, service canonical under the configured origin, unique placeholder titles/descriptions, and `noindex, nofollow` confirmed. |
| Structured-data review | Zero JSON-LD blocks in placeholder mode; unit tests verified representative LocalBusiness/Service output and omission of unsupported optional claims. |

## Remaining limitations

- Automated tests use Chromium only; Firefox, WebKit, real mobile browsers, real assistive technology, visual-regression testing, and final-brand contrast testing are not included.
- The in-app browser could not provide a reliable uninterrupted synthetic Tab sequence. A real keyboard-only traversal remains required.
- Current performance characteristics are for lightweight placeholder media with analytics disabled and no external embeds. Final images, fonts, maps, scheduling, forms, analytics, consent controls, and provider scripts require new performance, accessibility, privacy, and security review.
- The CSP is intentionally limited to robust baseline restrictions. Provider-specific `script-src`, `connect-src`, `img-src`, `frame-src`, nonce/hash, and reporting directives must be designed and tested after integrations are chosen.
- A full production redirect/canonical-host policy depends on the final domain and hosting configuration.
- The reviews-page flag is reserved and deliberately rejected; review-platform callouts can be shown through the testimonials feature when a verified URL is configured, but a dedicated reviews route requires a future explicit task.
- Dependency installation used npm 9 with bundled Node 24 for verification; CI/Vercel should use a supported current Node/npm combination and rerun `npm ci`.

## External services not configured

- Formspree production and test endpoints.
- Analytics provider and consent implementation.
- Scheduling provider.
- Map embed or map destination.
- Google Business Profile.
- Search Console and Bing Webmaster Tools.
- Vercel project, production/preview environment values, domain, DNS, and SSL.
- Any CMS, database, image CDN, upload service, review widget, CRM, or server-side email provider; these are intentionally absent.

## Launch blockers

1. Replace and approve all 113 placeholder/reserved values; set `contentStatus` to `verified` only after review.
2. Replace or remove placeholder logo/hero media and verify every final image's rights, dimensions, crop, compression, and alternative text.
3. Configure the real production domain in contact and SEO configuration; keep indexing disabled until launch approval.
4. Replace/adapt starter privacy and terms text to actual practices and obtain appropriate qualified review.
5. Configure and manually test the approved production form provider, recipient, trusted-boundary rules, spam controls, retention, and one authorized delivery.
6. Verify final business facts, services, hours, service areas, owner/team content, credentials, projects, testimonials, ratings, and claims; leave anything unverified absent.
7. Complete production Vercel/domain/DNS/SSL/redirect/environment review and confirm preview indexing behavior on the actual deployment.
8. Repeat accessibility, keyboard, screen-reader/device, responsive, broken-link, console, metadata, structured-data, security, and performance checks with final client content and integrations.
9. Enable indexing only after the launch checklist is approved, then verify and submit the production sitemap.

## Recommended next steps

1. Preserve this commit as the reusable base and create a separate client-specific repository or branch.
2. Complete `docs/content-collection-questionnaire.md` without collecting credentials or sensitive information.
3. Follow `docs/new-client-checklist.md`, keeping routine edits within typed content, images, environment values, and legal text.
4. Run the complete clean-checkout sequence in `docs/testing-guide.md` after each meaningful customization.
5. Complete `docs/launch-checklist.md` and `docs/deployment-guide.md` with the actual Vercel project and providers before enabling indexing.
