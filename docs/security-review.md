# Security Review

Reviewed July 31, 2026. This is a focused review for a mostly static, public local-business marketing site. It is not a penetration test, a provider audit, or a claim that the website is completely secure. Re-run the review after client content, domains, form delivery, analytics, maps, scheduling, hosting, or server-side features change.

## Scope and threat model

The site publishes public marketing content, uses statically generated pages, and has no authentication, database, CMS, customer portal, payment flow, file upload, or first-party email API. Its primary risks are dependency compromise, accidental secret or placeholder publication, malicious or misconfigured external integrations, form spam and personal-data handling, cross-site scripting through future unsafe rendering, framing, and deployment mistakes.

Reviewed areas:

- direct and transitive dependencies and npm advisories;
- environment variables and deployment separation;
- form endpoint selection, validation, limits, honeypot, provider errors, and spam controls;
- logging and personal information;
- external links, analytics, maps, and scheduling;
- security headers, framing, referrer behavior, permissions, and CSP feasibility;
- React escaping, JSON-LD serialization, `dangerouslySetInnerHTML`, source maps, previews, placeholders, and uploads.

## Current controls

### Dependencies

The direct runtime dependencies are Next.js 16.2.12, React 19.2.8, and React DOM 19.2.8. Next.js 16.2.12 was the latest published 16.2.x patch returned by the registry during this review. Tailwind CSS and its PostCSS integration are 4.3.3.

The initial `npm audit` reported vulnerable transitive versions bundled beneath Next.js:

- PostCSS 8.4.31 was covered by the npm advisories for unsafe CSS stringification and source-map path/file disclosure.
- Sharp 0.34.5 was covered by an inherited libvips advisory.

Because moving outside the approved Next.js release line was not authorized, `package.json` now uses narrow npm overrides for PostCSS 8.5.25 and Sharp 0.35.3. The final installed tree deduplicates Next.js to the patched PostCSS and uses the patched Sharp version. The final `npm audit --json` reported zero known vulnerabilities across 469 dependencies.

An audit is a point-in-time registry result, not proof that dependencies are vulnerability-free. Keep the overrides until a patched Next.js release carries safe transitive versions, then remove and retest them deliberately.

### Environment variables and secrets

- `.env*` is ignored except `.env.example`; `.vercel`, PEM files, build output, test reports, and logs are ignored.
- `.env.example` contains names and empty/public examples only.
- Source code contains no `NEXT_PUBLIC_` environment access. Documentation explicitly prohibits using that prefix for secrets.
- Form endpoints and analytics identifiers are browser-visible by design and are not treated as API secrets.
- Production and Preview form values are separated. `VERCEL_ENV=preview` uses only `CONTACT_FORM_TEST_ENDPOINT`; Production uses `CONTACT_FORM_ENDPOINT` or the deliberately configured public fallback.
- Endpoint parsing accepts only absolute HTTPS URLs.

The Git index contained no tracked files at review time, so no committed secret could be verified from repository history. A credential-pattern scan of the current working tree found no private-key blocks or credential-shaped assignments. This must be repeated after files are staged and before the first push.

### Contact form

The browser applies semantic required fields, type checks, telephone syntax, allowlisted contact methods, an allowlisted configured service, consent, and shared length limits. Important limits include 80 characters for name, 254 for email, 30 for telephone, 100 for service/location/timeline/budget, and 2,000 for the project description.

The form deliberately asks for ordinary inquiry data only and tells users not to send passwords, payment-card data, government identifiers, medical data, or other sensitive information. It has no file field.

The `_gotcha` honeypot is hidden from normal interaction. With JavaScript, a filled honeypot produces a generic success state without sending the request. Without JavaScript, the named honeypot reaches the external provider for provider-side handling. This is useful against unsophisticated bots but is not a rate limiter or complete spam control.

Client validation can be bypassed. The configured form provider is the trusted processing boundary and must enforce required fields, maximum lengths, spam filtering, origin controls where available, and rate limits. The website cannot guarantee those controls from static client code.

Form failures use generic public messages and do not log the form body. Field errors returned by the configured provider are accepted only for known fields, trimmed, capped at 200 characters, and rendered through React escaping. They should still be considered provider-controlled text.

### Personal information and logging

- Form values are sent directly to the configured HTTPS form endpoint and are not stored in this repository or a first-party database.
- Analytics events contain fixed conversion names only; form field values are not attached.
- Client form failures are not logged with their payloads.
- The route error boundary now logs only a generic label and optional Next.js digest, not the full error object.
- Content validation logs configuration paths and placeholder state, not lead submissions or environment values.

Hosting and external-provider logs may still contain request metadata such as IP address, user agent, path, time, and provider submission records. Retention, access, redaction, and deletion are operational/provider responsibilities.

### External links and integrations

Current external links that open a new tab use `rel="noopener noreferrer"`. Typed configuration validation requires integration, social, review, and testimonial-source URLs to be valid HTTPS URLs. Configured calls to action accept only root-relative paths or valid HTTPS, E.164 `tel:`, or valid `mailto:` destinations. Telephone and email actions use `tel:` and `mailto:` intentionally.

Scheduling is a normal external link, not an embedded widget, so it adds no scheduling-provider script to the site. Map content is optional and lazy-loaded only when an HTTPS embed URL is configured. The iframe now uses `referrerPolicy="no-referrer"`. It is not sandboxed because provider map requirements vary and an untested sandbox can break the embed; the configured map origin must therefore be treated as trusted.

Analytics is disabled by default and renders no provider loader. When enabled, the implementation loads only the selected Plausible or Google Analytics integration after its configured consent condition. Conversion events contain no user-entered personal information. `PLAUSIBLE_SCRIPT_SRC` intentionally permits a provider-supplied root-relative or HTTPS URL, which means anyone able to change the deployment environment could select arbitrary script code. Limit environment access and verify the exact provider origin before enabling it.

### XSS and markup handling

- No application code uses `dangerouslySetInnerHTML`.
- Client content and provider messages render through React's normal escaping.
- JSON-LD is created from typed objects and serialized with `<`, `>`, `&`, and line-separator escaping so content cannot close the script element.
- There is no runtime CMS, user-generated HTML, Markdown renderer, or HTML sanitizer because the starter accepts no rich HTML.
- URLs are validated before use, but client configuration remains trusted source code and requires review.

Any future CMS, rich text, review import, query-driven rendering, or raw HTML requirement changes this XSS assessment and requires sanitization and trust-boundary design before implementation.

### Headers and browser controls

`next.config.ts` now applies these headers to all routes:

| Header | Current policy | Purpose |
| --- | --- | --- |
| `Content-Security-Policy` | `frame-ancestors 'none'; object-src 'none'; base-uri 'self'` | Prevents framing, disables plugin objects, and restricts document base URLs without creating an untested provider allowlist. |
| `X-Frame-Options` | `DENY` | Legacy defense against clickjacking. |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits cross-origin referrer detail. The map iframe is stricter with `no-referrer`. |
| `Permissions-Policy` | camera, geolocation, microphone, payment, and USB disabled | Removes browser capabilities the current site does not need. |
| `Strict-Transport-Security` | one year | Instructs browsers to use HTTPS after a valid HTTPS visit. No `includeSubDomains` or preload commitment is made. |
| `X-DNS-Prefetch-Control` | `off` | Avoids speculative DNS lookups by default. |

The Next.js technology header is disabled. Production browser source maps are explicitly disabled; build/server maps may still exist inside deployment artifacts and must not be published as public static files.

The CSP is intentionally limited to safe, provider-independent directives. A full `default-src`, `script-src`, `style-src`, `img-src`, `connect-src`, `frame-src`, and `form-action` policy was not added because Next.js scripts/styles and the optional form, Plausible, Google Analytics, and map origins vary by client. Guessing these directives could break rendering, hydration, form delivery, analytics, or maps.

### Preview and placeholder controls

- Development and recognized Preview deployments are non-indexable.
- Placeholder content forces non-indexing even in a production-mode build.
- Production validation visibly reports remaining placeholders.
- Preview form delivery uses only a dedicated test endpoint.
- Deployment protection is recommended in addition to `noindex` when previews contain confidential prelaunch material.

`noindex` is not access control. Anyone with an unprotected preview URL may still view it.

### File uploads

No upload feature or upload boundary exists. There is no `<input type="file">`, multipart upload handler, presigned upload flow, object-storage SDK, file parser, or upload route. The browser uses `FormData` only to submit named text/select/checkbox fields to the external form provider. The default intentionally excludes project-photo uploads.

Adding uploads later requires a new review covering authentication or abuse controls, file count and size limits, MIME and signature validation, malware handling, storage permissions, public/private access, metadata stripping, retention/deletion, provider cost controls, privacy disclosures, and safe image processing.

## Issues fixed

- Replaced vulnerable transitive PostCSS and Sharp versions using tested npm overrides while retaining Next.js 16.2.12.
- Added provider-independent CSP framing/object/base restrictions.
- Added framing, MIME sniffing, referrer, permissions, HSTS, and DNS-prefetch headers.
- Disabled the `X-Powered-By` header and explicitly disabled production browser source maps.
- Limited external provider field-error text to 200 trimmed characters.
- Reduced the route error boundary log to a generic label and digest.
- Changed the optional map iframe to send no referrer.
- Added validation that rejects unsafe social, testimonial-source, and call-to-action URL schemes.
- Confirmed Preview uses the test form endpoint and Production uses the live endpoint.
- Confirmed no upload field, handler, SDK, or storage path exists.

## Accepted risks

- The public form endpoint is visible in HTML and network requests; this is required for a progressively enhanced external form.
- Browser validation and the honeypot are bypassable and cannot replace provider-side validation, rate limiting, and abuse handling.
- The standard inquiry form collects contact information and project details because responding to leads is its purpose.
- The optional map iframe runs content from a trusted configured provider without a sandbox.
- The minimal CSP does not yet restrict every resource origin.
- HSTS cannot protect a user's first-ever insecure visit unless the domain later meets and adopts preload requirements; preload was not enabled.
- `noindex` does not make Preview private.
- Dependency scanning cannot detect every malicious or undisclosed package issue.

## Provider-dependent risks

- Formspree or a replacement provider controls trusted-boundary validation, spam filtering, rate limits, delivery, storage, retention, breach response, and recipient access.
- Analytics providers control their scripts, collection endpoints, cookies, retention, and downstream processing.
- A map provider receives the iframe request and controls code/content inside its frame.
- A scheduling destination receives users after navigation and controls its own data collection.
- Vercel or another host controls TLS termination, deployment access, build/runtime logs, environment-variable access, deployment protection, and incident recovery.
- DNS, domain, email, Search Console, and Google Business Profile accounts have independent access and recovery risks.

Review provider contracts, privacy terms, data locations, retention, subprocessors, account security, and current technical setup before launch. Provider marketing claims are not a substitute for configuration verification.

## Client operational responsibilities

- Own business-critical hosting, domain, form, analytics, scheduling, map, and search accounts whenever practical.
- Use unique passwords, multifactor authentication, least-privilege roles, and current recovery contacts. Do not share passwords or recovery codes through project documents.
- Keep production and Preview environment values separate and restrict who can change them.
- Verify form recipients, spam folders, retention, deletion, and privacy-policy accuracy.
- Publish only accurate, permission-cleared content, images, testimonials, credentials, and claims.
- Remove expired announcements, staff details, credentials, and access promptly.
- Review host and provider logs without copying lead contents into tickets or source control.
- Keep domain, hosting, and provider billing current and maintain a known-good rollback path.

## Recommended future improvements

- Expand the existing automated header assertions if future routes or deployment adapters apply policies differently.
- Add a staged CSP reporting period after final providers and domains are known, then enforce a complete allowlist if testing shows it is maintainable.
- Add automated secret scanning and `npm audit` to continuous integration once a CI workflow is approved.
- Use provider origin restrictions and server-side field rules where the form service supports them.
- Add accessible abuse protection only if observed spam justifies it.
- Consider monitored server-side form handling only when delivery, CRM, or abuse requirements outweigh the operational cost.
- Establish a dependency-update cadence that reviews and later removes overrides when upstream packages are patched.
- Consider error monitoring only if server behavior grows, with explicit personal-data scrubbing and retention controls.

## Items requiring re-review after integrations change

Re-review security before:

- enabling or replacing form delivery;
- adding a server route, Server Action, webhook, CRM, database, CMS, or authentication;
- enabling Plausible, Google Analytics, a tag manager, advertising, or session recording;
- changing consent behavior or privacy jurisdictions;
- adding a map, scheduling widget, review widget, chat widget, video, or other embed;
- adding remote images, an image CDN, user uploads, or file processing;
- adding redirects/proxy logic, middleware, cookies, or request-dependent rendering;
- changing hosting, production branch, domain, DNS, certificates, or deployment protection;
- accepting user-generated HTML, Markdown, rich text, or imported review content;
- publishing source maps or changing build-output handling;
- materially changing collected form fields or data retention.

## Verification commands

Run these before launch and after material dependency or integration changes:

```bash
npm audit
npm ls next react react-dom postcss sharp --all
npm run lint
npm run typecheck
npm run validate:content
npm run test
npm run build
```

Also inspect production response headers, Preview indexing, actual provider requests, browser console/network behavior, and the host/provider access configuration. Do not infer provider security from local tests alone.
