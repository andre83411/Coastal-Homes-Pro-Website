# Developer and Client Handoff Guide

This guide is the operating manual for transferring, updating, deploying, and recovering a client site built from this starter. It complements the field reference in [client-customization.md](client-customization.md), the prelaunch checks in [launch-checklist.md](launch-checklist.md), and the recurring tasks in [maintenance-checklist.md](maintenance-checklist.md).

## Ownership labels

Every procedure below uses these labels:

- **Client:** A nontechnical business owner or designated content approver can supply, verify, and approve this information. Direct repository edits are reasonable only when the client is comfortable with Git and follows the review workflow.
- **Developer:** Requires typed source changes, Git, integration configuration, technical testing, or deployment work.
- **Hosting provider:** Depends on capabilities or settings supplied by the selected Next.js-compatible host.
- **External service:** Requires an account or configuration outside the website, such as form delivery, analytics, scheduling, maps, Google Business Profile, or webmaster tools.

The client should own business-critical external accounts whenever practical. Grant a developer the minimum access needed; never share passwords in repository files or questionnaires.

## Safe change workflow

**Owner: Developer; approval: Client**

1. Collect the requested content and identify who verified factual claims.
2. Create a Git branch for the change.
3. Update typed content, images, environment values, or legal text without modifying unrelated reusable components.
4. Run the relevant checks. For a normal handoff, run `npm run lint`, `npm run typecheck`, `npm run validate:content`, `npm run test`, and `npm run build`.
5. Review the site at mobile and desktop widths. Check the changed path, navigation, keyboard behavior, and any affected integration.
6. Have the client approve copy, claims, images, contact details, and legal text.
7. Commit the reviewed changes and deploy through the selected host.
8. Complete the relevant sections of the launch checklist. Record the deployed commit and any external-service changes.

Do not edit directly in production, silently overwrite client content, or publish fictional placeholder claims.

## Developer setup

**Owner: Developer**

### Clone and install

```bash
git clone <repository-url>
cd "Reusable Local-Business Website Template"
npm ci
cp .env.example .env.local
```

Replace `<repository-url>` with the authorized HTTPS or SSH URL. Do not put a token in the command or commit `.env.local`.

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000`. Placeholder mode is intentionally conspicuous during development.

### Run quality checks

```bash
npm run lint
npm run typecheck
npm run validate:content
npx playwright install chromium
npm run test
npm run build
```

The Playwright install is normally needed once per development environment. See [testing-guide.md](testing-guide.md) for individual test commands, coverage, and manual test requirements.

## Content updates

The client supplies and approves source material. A developer normally applies repository changes so TypeScript, validation, cross-references, and the built site can be checked together.

### Change business identity

**Client:** Provide the official business name, legal name if different, tagline, accurate descriptions, ownership/team information, production domain, and approved brand assets.

**Developer:** Update identity and branding fields in `src/content/business.ts`. Replace typed brand assets under `public/images/brand`, update their `ImageAsset` entries, and verify the header, footer, manifest, metadata, and structured data. Do not insert business-specific wording into reusable components.

### Update telephone and email

**Client:** Confirm the public raw telephone number, preferred display format, public email address, and preferred contact method.

**Developer:** Update `contact.phone`, `contact.phoneDisplay`, `contact.email`, and `contact.preferredContactMethod` in `src/content/business.ts`. Use a dialable international-style raw number where practical; the display value may be human-friendly. Verify that phone links use `tel:` and email links use `mailto:` on the header, footer, mobile conversion bar, homepage, and contact page.

### Change business hours

**Client:** Supply regular hours, closed days, and any temporary notice. Confirm whether hours are office, phone, or service hours.

**Developer:** Update the typed business-hours entries and any configured announcement in `src/content/business.ts`. Keep temporary notices dated and remove them when expired. Check the footer and contact page for clean rendering.

### Add a service

**Client:** Provide an accurate service name, category, descriptions, common tasks, benefits, images, and related FAQs. Avoid unsupported claims.

**Developer:** Add a unique enabled `Service` entry to `src/content/services.ts`, using a stable lowercase URL slug. Add only real image references, and add the service slug to relevant `serviceSlugs` arrays in `src/content/faqs.ts`. Add the slug to `featuredServiceSlugs` only if it should appear on the homepage. Related-service links are derived from the other enabled services. Run content validation and confirm `/services/<slug>`, metadata, structured data, sitemap inclusion, and related links.

### Remove a service

**Client:** Confirm whether the service should be temporarily hidden or permanently removed and whether old links need a replacement destination.

**Developer:** Prefer setting the service to disabled first. Remove its slug from featured services and remove or update project and FAQ references. For permanent removal, delete the entry only after references are cleared. Confirm that the route returns not found and is absent from navigation and the sitemap. If an established public URL needs a redirect, add and test a deliberate Next.js redirect rather than leaving an accidental broken link.

### Add a service area

**Client:** Provide the real cities, counties, or general coverage region and clarify whether travel restrictions apply.

**Developer:** Update the typed service-area configuration in `src/content/business.ts`. Enable the service-area feature only when there is useful content. Verify homepage, footer, contact, service, and service-area pages. Do not generate thin city pages or invent local details.

### Add a project

**Client:** Supply permission-cleared photographs, an accurate title and description, a suitably general location, service category, optional completion date, and explicit before/after pairing where applicable.

**Developer:** Add the typed project in `src/content/projects.ts`, store optimized local files under `public/images/projects`, and reference existing service slugs. Mark development examples as placeholders; never imply that a sample project is real. Verify gallery order, image dimensions, alternative text, and the projects feature flag.

### Replace images

**Client:** Provide original, permission-cleared logo, team, service, and project files plus factual context for alternative text. Do not provide images the business cannot publish.

**Developer:** Follow [image-guide.md](image-guide.md). Put descriptive optimized files in the matching `public/images/brand`, `services`, `projects`, or `team` directory; update typed `ImageAsset` paths and intrinsic dimensions; and remove references before removing obsolete files. Verify crops, layout stability, meaningful alt text, decorative empty alt text, mobile loading, and the likely LCP image.

### Add a real testimonial

**Client:** Provide the exact approved testimonial, display name or approved attribution, optional customer location, source URL when appropriate, and permission to publish. Confirm that it is genuine.

**Developer:** Add the typed item to `src/content/testimonials.ts`, remove any placeholder labeling only for verified content, and enable testimonials only when publishable items exist. Do not add stars, an average rating, or review count unless verified configuration supports them. Keep external review links safe and accurate.

### Update credentials

**Client:** Provide the precise approved license, insurance, bonding, certification, association, guarantee, and credential wording plus any required qualifiers or expiration information.

**Developer:** Update only the matching typed fields in `src/content/business.ts`. Leave unknown values empty. Verify the locations where credentials appear and remove expired claims promptly. Never infer coverage, licensure, or certification from a business category.

### Change calls to action

**Client:** Approve the action wording and destination: telephone, quote form, scheduling, or another public path.

**Developer:** Update the central call-to-action configuration in `src/content/business.ts`. Keep labels descriptive, preserve consistent destinations, and verify header, hero, sections, mobile conversion bar, and analytics event classification. Do not put client-specific calls to action directly into reusable components.

## Integration updates

Integrations are optional, configuration-driven, and should disappear cleanly when disabled. Public URLs are not secrets; API keys and service tokens are secrets and must remain server-side environment values if a future integration needs them.

### Configure form delivery

**Owners: Developer and External service; approval: Client**

1. The client creates or owns the form-provider account and confirms the recipient inbox.
2. Follow [form-setup.md](form-setup.md) to create a dedicated endpoint and apply the provider's spam controls.
3. Put the public endpoint in `CONTACT_FORM_ENDPOINT` in `.env.local` and the hosting provider's environment-variable settings. Do not add a client-side email API key.
4. Test development behavior without claiming delivery, then use the provider's test procedure or an explicitly configured test endpoint.
5. After deployment, submit a clearly labeled test message, verify provider acceptance and inbox delivery, check accessible success/failure states, and remove test data according to the client's retention policy.

Photo uploads are not part of the default starter because they require additional security, privacy, storage, and provider decisions.

### Configure analytics

**Owners: Client, Developer, and External service**

Analytics is disabled by default. The client chooses no analytics, a privacy-focused provider, or Google Analytics and determines any jurisdiction-specific consent requirements with appropriate advice. The developer follows [analytics-guide.md](analytics-guide.md), sets only the documented environment values, and verifies that no form-entered personal information is sent. The external service owns collection and reporting behavior. Do not add a consent banner unless the selected configuration actually requires one.

### Add a scheduling link

**Owners: Client, Developer, and External service**

The client owns the scheduling account and supplies its public HTTPS booking URL. The developer sets `integrations.schedulingUrl` in `src/content/business.ts` and enables the scheduling feature flag. Test the external link, safe link attributes, mobile behavior, and the scheduling conversion event. Prefer a link over an embedded widget to limit JavaScript, privacy, and performance cost.

### Add a map link or lazy-loaded embed

**Owners: Developer and External service; approval: Client**

- For a lightweight public link, configure the verified Google Business Profile URL or an approved public map destination in typed configuration. If a separate map-link field is required, a developer should add it to the shared types and configuration rather than hard-code it in a page.
- For an embed, set the approved public HTTPS `integrations.mapEmbedUrl`. The contact page renders the map only when this value exists, and its treatment must remain lazy-loaded or click-to-load.

Confirm that the destination represents the right business or service region. Recheck provider terms, privacy requirements, Content Security Policy, keyboard access, and mobile performance. Never invent an address or coordinates.

### Connect Google Business Profile

**Owners: Client, Developer, and External service**

The client claims and maintains the profile through Google and supplies its verified public URL; no account password is needed. The developer sets `integrations.googleBusinessProfileUrl` in `src/content/business.ts`, then checks external-link behavior and review-platform conversion tracking where applicable. Keep the public name, address or service-area status, telephone number, hours, and website domain consistent with verified site content. See [seo-guide.md](seo-guide.md) for the wider local-search setup.

## Deployment and operations

The starter is compatible with Vercel and intended to remain portable to other hosts that support the selected Next.js version. The exact dashboard controls, DNS records, logs, and rollback capabilities belong to the chosen hosting provider; use that provider's current official documentation rather than assuming a particular interface. For the approved Vercel workflow and portability review, see [deployment-guide.md](deployment-guide.md).

### Configure environment variables

**Owners: Developer and Hosting provider**

1. Copy `.env.example` to `.env.local` for local development.
2. Set only the values required by enabled integrations. Keep `.env.local` uncommitted.
3. Add the corresponding variables to the host's protected environment settings for the intended preview and production environments.
4. Never store secrets in `src/content`, expose them with a `NEXT_PUBLIC_` prefix, or paste them into tickets and questionnaires.
5. Rebuild or redeploy after environment changes when required by the host, then verify the affected integration.

Environment values are deployment inputs, not a substitute for the public typed business configuration.

### Deploy

**Owners: Developer and Hosting provider; approval: Client**

1. Confirm the host supports the project's Node and Next.js requirements and uses npm with the committed lockfile.
2. Run the complete local verification sequence and resolve failures.
3. Push the reviewed commit to the authorized Git remote.
4. Connect or deploy the repository using the host's documented Next.js workflow. Use `npm run build` as the production build command unless the host detects it automatically.
5. Configure production environment values through the host.
6. Review the preview deployment before promoting or deploying it to production.
7. Record the deployed commit, production URL, host owner, and integration owners without recording secrets.

### Connect a custom domain

**Owners: Client, Developer, Hosting provider, and domain/DNS service**

The client retains ownership of the domain and knows which account controls DNS. A developer adds the exact production origin to typed SEO configuration, attaches the domain through the selected host, and enters only the DNS records the host currently supplies. The hosting and DNS providers perform domain verification and propagation. Do not guess A, AAAA, CNAME, or nameserver values. Test the canonical hostname and redirect behavior after propagation.

### Verify SSL/TLS

**Owners: Hosting provider and Developer**

Use a host that provisions and renews a valid certificate for the custom domain. After DNS is active:

1. Open the canonical production URL using `https://` in a browser and confirm there is no certificate warning.
2. Confirm the certificate covers the intended hostname and is currently valid.
3. Confirm an `http://` request redirects to the canonical `https://` URL.
4. Check representative assets and form actions for mixed-content errors.

If any check fails, inspect the host's domain/certificate status and current documentation; do not bypass browser certificate warnings.

### Test the production form

**Owners: Developer and External form service; recipient confirmation: Client**

Use a clearly labeled, nonsensitive test submission after the production endpoint is configured. Verify client-side errors, honeypot behavior, accessible status feedback, provider acceptance, recipient delivery, reply handling, and failure behavior. Check the provider dashboard or logs if supported. Do not put real customer data in a test. Follow [form-setup.md](form-setup.md) for limitations and replacement options.

### Verify metadata

**Owner: Developer**

Inspect the rendered HTML or browser document head on the homepage, contact page, service overview, and a generated service page. Confirm unique titles and descriptions, the configured production canonical URL, Open Graph data, icons, robots behavior, breadcrumb and business structured data, and no invented address/rating/license properties. Confirm preview and placeholder environments remain non-indexable as configured. See [seo-guide.md](seo-guide.md).

### Submit and verify the sitemap

**Owners: Developer and External webmaster services**

Open the production `/sitemap.xml` and verify that it uses the configured canonical domain, contains expected indexable pages and enabled service routes, and excludes unknown or disabled service slugs. Add the sitemap through the client's verified Google Search Console and Bing Webmaster Tools properties using each service's current interface. Monitor processing errors; submission does not guarantee indexing.

### Roll back a deployment

**Owners: Developer and Hosting provider**

1. Identify the last known-good commit and deployment before changing production.
2. Preserve evidence about the failure, including the affected route, time, logs, and current commit, without copying secrets or customer data.
3. If the host supports deployment rollback or promotion of a previous immutable deployment, follow its official procedure.
4. Otherwise, create a Git revert commit for the faulty change, run the critical checks, push it, and deploy that commit normally.
5. Verify the production site, form, metadata, and affected journey after rollback.
6. Document the incident and create a separate reviewed fix.

Do not use history-rewriting commands such as `git reset --hard` for routine production recovery.

### Restore code using Git

**Owner: Developer**

First inspect state without changing it:

```bash
git status
git diff
git log --oneline --decorate -20
```

For a committed faulty change, prefer a reversible commit:

```bash
git switch -c recovery/revert-change
git revert <bad-commit>
```

Run checks, review the revert, then commit or push through the normal workflow as applicable. If a single tracked file must be restored from a known commit, first preserve current work on a branch or commit, then use:

```bash
git restore --source=<known-good-commit> -- path/to/file
```

Review and commit that restoration. `git restore` discards the selected file's current uncommitted content, so resolve the exact path and preserve work first. For uncertain recovery, stop and ask a repository maintainer rather than deleting files or rewriting shared history.

## Handoff record

At the end of a client handoff, record these items in the team's approved secure project system:

- production domain and canonical hostname;
- repository owner, default branch, and latest deployed commit;
- hosting provider and account owner;
- form, analytics, scheduling, map, Google Business Profile, Search Console, and Bing property owners;
- renewal contacts for domain and hosting;
- date and result of the launch checklist;
- date of the next maintenance review;
- known limitations and deferred work.

Record ownership and locations, not passwords, API keys, recovery codes, customer submissions, or other sensitive information.
