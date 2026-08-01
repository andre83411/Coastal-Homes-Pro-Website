# Vercel Deployment Guide

This guide prepares the starter for the Vercel workflow approved in the implementation plan. It does not authorize or perform a deployment. Complete [new-client-checklist.md](new-client-checklist.md) and [launch-checklist.md](launch-checklist.md) before production launch.

## Current deployment-readiness audit

| Area | Current behavior | Launch action |
| --- | --- | --- |
| Production build | `npm run build` runs placeholder validation before `next build`. Placeholder mode produces an explicit warning and remains non-indexable. | Replace and verify all placeholder content before launch, then rerun the complete quality suite. |
| Environment variables | Supported variables are documented in `.env.example`; `.env*` is ignored except `.env.example`. No secret is exposed through `NEXT_PUBLIC_`. | Create separate Preview and Production values in Vercel. Redeploy after changing build-time values. |
| Preview separation | `VERCEL_ENV=preview` selects non-indexable metadata and the optional test form endpoint. Production selects the live form endpoint. | Keep the Vercel system environment available and verify both behaviors on the first preview. |
| Canonical URL | Canonicals, Open Graph URLs, sitemap URLs, and structured-data URLs come from `businessConfig.seo.siteUrl`, never a generated preview URL. | Set the final HTTPS production origin before the first indexable build. |
| Preview indexing | Preview and development environments return `noindex`; `robots.txt` disallows crawling. Placeholder mode is also non-indexable in every environment. | Inspect a deployed preview's page metadata and `/robots.txt`; deployment protection is an additional access control, not a replacement for `noindex`. |
| Images | Local typed assets use `next/image`; `next.config.ts` requests AVIF and WebP. No `output: "export"` or `unoptimized` override disables the normal optimizer. | Check `_next/image` responses and final client image dimensions on Preview and Production. |
| Form delivery | Production uses `CONTACT_FORM_ENDPOINT`; development and recognized previews use `CONTACT_FORM_TEST_ENDPOINT`. Invalid or non-HTTPS endpoints fail clearly. Empty values disable delivery with an explicit message. | Configure distinct provider endpoints and perform only approved, labeled test submissions. |
| Analytics | `ANALYTICS_PROVIDER=none` renders no provider loader. Plausible and GA are opt-in and require valid provider values. | Leave disabled unless the client approves a provider, privacy treatment, and any required consent flow. |
| Custom domain | The app is hostname-independent at runtime, while public canonical URLs are centrally configured. | Choose the canonical apex or `www` hostname, attach both desired hostnames, and configure a single redirect direction. |
| Redirects | No business-specific legacy redirects are currently required or configured. Unknown routes use the custom not-found page. | Inventory an existing client's URLs before migration. Add only deliberate redirects for replaced public URLs and test them. |
| Error pages | `not-found.tsx` supplies a non-indexable recovery page. `error.tsx` supplies a retry action and homepage route for uncaught route errors. | Test an unknown URL and a controlled preview-only error case; inspect logs without exposing personal information. |
| Secrets | The repository ignore rules exclude local environment files, PEM files, and `.vercel`. The starter has no credential-shaped values in source. | Review the staged diff before every push and use Vercel's protected environment settings for any future secret. |

The current repository uses normal Next.js output. Strict static export is intentionally not enabled because the default `next/image` optimizer and future server-boundary options should remain available.

## Release model

Use a protected `main` branch as the Vercel Production Branch:

1. Develop on a feature branch.
2. Push the branch and open a GitHub pull request.
3. Review the Vercel Preview deployment and repository checks.
4. Obtain client approval for factual content, claims, images, and policies.
5. Merge to `main` only after checks pass.
6. Let the connected Git integration build a Production deployment from `main`.
7. Run the post-deployment checks in this guide.

Vercel documents the Git-based preview/production workflow in [Deploying Git Repositories](https://vercel.com/docs/git) and its environment model in [Environments](https://vercel.com/docs/deployments/environments).

## Connect the GitHub repository to Vercel

**Owners: repository owner, Vercel project owner, and developer**

1. Ensure the project has an authorized GitHub remote, a committed `package-lock.json`, and a reviewed `main` branch.
2. In Vercel, create a project by importing the authorized GitHub repository. Grant the Vercel GitHub integration access only to the repository or organization scope it needs.
3. Select the repository root as the project root. This project is not nested in a monorepo.
4. Confirm Vercel detects Next.js. Keep `npm run build` as the build command and npm as the package manager; do not configure a static output directory.
5. Confirm `main` is the Production Branch.
6. Add environment variables to Preview and Production separately before relying on integrations.
7. Create the initial Preview from a non-`main` branch. Do not connect the client domain until the preview passes review.

Do not add a Vercel access token to the repository. The normal Git integration does not require a project token in application source. See Vercel's [GitHub integration documentation](https://vercel.com/docs/git/vercel-for-github).

## Preview deployments

Vercel normally creates a unique Preview deployment for non-production branches and pull requests. Treat Preview as review infrastructure, not as a public marketing URL.

For every Preview:

- confirm `VERCEL_ENV` resolves to `preview`;
- confirm the document robots metadata is `noindex, nofollow` and `/robots.txt` disallows `/`;
- confirm canonical links still point to the configured production domain;
- leave `CONTACT_FORM_TEST_ENDPOINT` empty for no delivery, or use a dedicated test endpoint;
- never give Preview the live `CONTACT_FORM_ENDPOINT` as its test endpoint;
- leave analytics disabled unless a deliberate analytics test is underway;
- check navigation, custom not-found behavior, images, accessibility, and the contact form;
- use [Deployment Protection](https://vercel.com/docs/deployment-protection) when access should be restricted, while retaining application-level `noindex` defense in depth.

Preview protection can change how external tools access a deployment. Test protected previews in an authenticated browser and test public search behavior only on the intended production domain.

## Production deployments from `main`

Merging or pushing an approved commit to the configured Production Branch creates a Production deployment under Vercel's Git workflow. Before merge, run:

```bash
npm run lint
npm run typecheck
npm run validate:content
npm run test
npm run build
```

The production content must use `contentStatus: "verified"`, have indexing explicitly enabled only after launch approval, and contain no placeholder markers or reserved client values. After Vercel reports a successful deployment, verify the exact commit, canonical domain, core pages, error pages, form, metadata, robots, sitemap, images, and optional analytics.

## Environment variables

Vercel applies variables by environment and changes take effect only on new deployments. Use its [Environment Variables documentation](https://vercel.com/docs/environment-variables) for the current interface and behavior.

| Variable | Preview | Production | Sensitive? |
| --- | --- | --- | --- |
| `CONTACT_FORM_TEST_ENDPOINT` | Empty or dedicated test endpoint | Leave empty | Public endpoint, but keep environments separate |
| `CONTACT_FORM_ENDPOINT` | Leave empty | Approved live endpoint | Public endpoint, not an email API key |
| `ANALYTICS_PROVIDER` | `none` unless deliberately testing | `none`, `plausible`, or `google-analytics` after approval | No |
| `ANALYTICS_CONSENT_MODE` | `required` by default | `required` unless qualified review approves `always` | No |
| `PLAUSIBLE_SCRIPT_SRC` | Only when testing Plausible | Provider-supplied value when enabled | No |
| `GOOGLE_ANALYTICS_MEASUREMENT_ID` | Only when testing GA | Client's approved GA4 ID when enabled | No |

`VERCEL_ENV` is a Vercel system variable consumed by the application to distinguish Preview from Production. Confirm system environment variables are available using Vercel's current [system environment variable guidance](https://vercel.com/docs/environment-variables/system-environment-variables). Do not manually set `VERCEL_ENV` to disguise one environment as another.

Rules:

- keep `.env.local` local and uncommitted;
- never use `NEXT_PUBLIC_` for a secret;
- scope values to the environment that needs them;
- use separate test and live form destinations;
- redeploy after a value changes;
- do not copy real lead data, tokens, or credentials into build/runtime logs.

## Custom domains and basic DNS

DNS maps a hostname such as `www.example.com` to the service that answers for it. The registrar manages domain ownership; the authoritative DNS provider publishes records; Vercel serves the attached hostname. These may be three different accounts.

1. The client confirms domain ownership, registrar, DNS provider, and account recovery contacts without sharing passwords.
2. Choose one canonical hostname: either the apex (`example.com`) or `www.example.com`.
3. Set `businessConfig.contact.websiteUrl` and `businessConfig.seo.siteUrl` to the same final HTTPS origin.
4. Add the intended domain(s) to the Vercel project.
5. At the authoritative DNS provider, enter exactly the records Vercel currently requests. Do not guess A, AAAA, CNAME, TXT, or nameserver values.
6. Wait for DNS propagation and Vercel verification.
7. Configure the noncanonical hostname to redirect permanently to the canonical hostname, preserving paths and query strings.
8. Verify `http` to `https`, apex/`www`, canonical tags, sitemap URLs, Open Graph URLs, and form origins.

Use Vercel's [Domains overview](https://vercel.com/docs/domains) and the selected DNS provider's official instructions. Do not remove existing mail-related MX or TXT records while changing website DNS.

## SSL/TLS behavior

Vercel attempts to issue a certificate after a domain is attached and its validation reaches Vercel. Certificate issuance depends on correct propagated DNS. See [Working with SSL Certificates](https://vercel.com/docs/domains/working-with-ssl).

After issuance:

- open the canonical `https://` URL without a certificate warning;
- verify the certificate covers every production hostname in use;
- verify `http://` redirects to `https://`;
- check for mixed-content errors;
- leave certificate renewal under the hosting/DNS arrangement unless a deliberate custom-certificate requirement exists.

Do not bypass browser warnings or launch while certificate validation is incomplete.

## Canonicals, indexing, and redirects

The generated deployment hostname is never used as the canonical. All canonical and sitemap URLs use `businessConfig.seo.siteUrl`.

Before enabling indexing:

1. Replace `https://example.com` in both public website URL fields.
2. Set `contentStatus` to `verified` only after content validation and client review.
3. Set `seo.indexing.allowIndexing` and `allowFollowing` to `true` only for the approved production launch.
4. Keep `blockPreviewDeployments` enabled.
5. Verify Production allows intended crawling while a current Preview remains blocked.

No route redirects are currently necessary for a new domain. For a replacement website, inventory the old sitemap, analytics landing pages, inbound-link targets, and Search Console pages before launch. Add one-to-one permanent redirects only where an old public URL has a genuine replacement. Avoid redirect chains and do not redirect every missing page to the homepage. Next.js documents supported configuration in [Redirecting](https://nextjs.org/docs/app/guides/redirecting).

## Image optimization

The project uses local `ImageAsset` objects and `next/image` with explicit dimensions or stable layouts. `next.config.ts` permits AVIF and WebP output. On Vercel, keep the normal Next.js image optimizer active:

- do not add `images.unoptimized: true`;
- do not set `output: "export"` for this deployment;
- use `priority` only for the likely hero LCP image;
- confirm below-the-fold images lazy-load;
- verify image requests use `_next/image`, return an appropriate modern format when supported, and retain correct aspect ratios;
- replace placeholders with compressed client-owned files before launch.

See the official [Next.js image guidance](https://nextjs.org/docs/app/getting-started/images) and this repository's [image-guide.md](image-guide.md).

## Form testing

Follow [form-setup.md](form-setup.md). Preview must use `CONTACT_FORM_TEST_ENDPOINT`; Production must use `CONTACT_FORM_ENDPOINT`. Empty endpoints are a valid disabled state.

Preview test:

1. Use a dedicated provider test form or leave delivery disabled.
2. Submit only labeled, nonsensitive test data.
3. Verify required-field errors, the honeypot path, failure feedback, and test destination.
4. Confirm no request reaches the live form endpoint.

Production launch test:

1. Obtain client approval for one clearly labeled test.
2. Verify provider acceptance and recipient delivery.
3. Verify accessible success and failure messages.
4. Review provider spam controls and retention.
5. Remove test records when appropriate.

Never test a browser-side email API key; the starter does not use one.

## Analytics testing

With `ANALYTICS_PROVIDER=none`, inspect the rendered page and Network panel to confirm no Plausible or Google Analytics script loads. No consent banner is needed solely for disabled analytics.

When deliberately enabling a provider:

1. Follow [analytics-guide.md](analytics-guide.md) and complete the client's privacy/consent review.
2. Use Preview-specific identifiers or a provider debug mode where available.
3. Test phone, quote, successful test-form, scheduling, and review-platform events.
4. Inspect payloads and confirm no names, telephone numbers, email addresses, locations, postal codes, descriptions, or other personal information are sent.
5. Confirm the script respects the configured consent mode.
6. Repeat a minimal test on Production after launch.

## Error pages and logs

Verify on Preview and Production:

- an unknown URL returns the custom 404 recovery page and non-indexable metadata;
- an unknown service slug uses the same not-found path;
- an intentionally triggered route error in a controlled test shows the retry and homepage actions;
- the response status is appropriate and no sensitive detail is shown to the visitor.

Vercel exposes deployment build logs and runtime logs through its project tooling; consult [Vercel Logs](https://vercel.com/docs/logs). This mostly static starter should produce little runtime activity unless dynamic features are later added. When investigating, filter by deployment, environment, route, status, and time. Never log form bodies, credentials, environment values, or personal information.

## Rollbacks

Vercel can reassign production traffic to an earlier deployment. Follow the current [deployment promotion and rollback guidance](https://vercel.com/docs/deployments/promoting-a-deployment).

1. Identify the affected production deployment and last known-good commit.
2. Preserve non-sensitive failure evidence and logs.
3. Roll back to the known-good deployment using Vercel's supported control.
4. Remember that an existing deployment retains the environment values from when it was built; an instant rollback does not rebuild it with current values.
5. Verify core routes, form delivery, canonical metadata, and the reported failure.
6. Create a Git revert commit for the faulty change so `main` matches the intended production state, run all checks, and deploy normally.

Do not use `git reset --hard` or rewrite shared history for routine rollback.

## Search Console verification and sitemap submission

The client should own the Google Search Console property and grant the developer the necessary access.

1. Launch the canonical HTTPS domain with verified content and production indexing enabled.
2. Add the canonical property in Search Console and use one of Google's supported ownership methods. Domain-property DNS verification is durable when the client controls DNS; use only the token Google provides.
3. Preserve required verification records during later DNS changes.
4. Inspect the homepage and representative service route with URL Inspection.
5. Open `https://<canonical-domain>/robots.txt` and `/sitemap.xml` publicly.
6. Confirm the sitemap contains canonical indexable routes and enabled services only.
7. Submit `/sitemap.xml` in Search Console and monitor processing results.

Use Google's current [site ownership verification](https://support.google.com/webmasters/answer/9008080), [Search Console getting-started guide](https://support.google.com/webmasters/answer/10267942), and [sitemap submission documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Verification and sitemap submission do not guarantee indexing.

## Post-deployment checklist

- [ ] The deployed commit is the approved `main` commit.
- [ ] Production content validation and build completed successfully.
- [ ] The canonical domain, apex/`www`, HTTPS, and redirects behave as approved.
- [ ] Production canonicals never use a preview or `vercel.app` hostname.
- [ ] Production robots and sitemap match the indexing decision.
- [ ] A current Preview remains non-indexable.
- [ ] Core pages, custom 404, and an enabled service route work.
- [ ] Final images are optimized, stable, and permission-cleared.
- [ ] Preview uses no form endpoint or the test endpoint; Production uses only the live endpoint.
- [ ] Analytics is absent when disabled, or approved events are verified without personal information.
- [ ] Search Console ownership and sitemap submission are complete after launch approval.
- [ ] The deployed commit, domain owner, Vercel owner, integration owners, and rollback result are recorded without secrets.

## Portability considerations

Portability requires verifying the target host's current Next.js adapter, environment variables, image optimizer, branch semantics, redirects, headers, and logs. Do not assume Vercel-specific environment variables exist elsewhere.

### Netlify

Netlify currently documents App Router, Server Components, static generation, route handlers, redirects, and `next/image` support through its OpenNext-based integration. Its deployment context exposes `CONTEXT`, which this starter recognizes for preview indexing and test-form separation. Confirm current Next.js 16.2 compatibility, environment scopes, image behavior, and any adapter limitations before migration. Follow [Netlify's Next.js documentation](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) rather than adding a legacy plugin by assumption.

### Cloudflare-compatible deployment

For a full Next.js deployment, Cloudflare documents an OpenNext adapter for Workers. Confirm the adapter's current support matrix, Node compatibility, image optimization arrangement, environment bindings, preview branch variable, redirects, and deployment commands before adding platform files. The starter recognizes `CF_PAGES_BRANCH`, assuming `main` is production; change that logic if another production branch is chosen. See [Cloudflare's Next.js on Workers guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/).

Do not treat an older static Pages workflow as equivalent to a full Next.js runtime without reviewing the active features.

### Traditional Node hosting

A traditional host must provide a supported Node version, run `npm ci`, build with `npm run build`, and serve with `npm run start`. Put a maintained reverse proxy in front of the Node process, terminate TLS securely, forward the correct host/protocol headers, persist logs safely, restart failed processes, and define deployment/rollback procedures. The default `next/image` optimizer works with `next start`, but the operator owns capacity, caching, patching, certificates, monitoring, and process security. See the official [Next.js self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting).

### Strict static export

Do not enable `output: "export"` for the current Vercel setup. A future static-host decision requires a separate compatibility review because strict export does not support the default runtime image optimizer, runtime redirects, request-dependent route handlers, server actions, cookies, and other server features. The form must remain an external progressive endpoint, images need a supported custom loader or pre-optimized strategy, and host-level 404/redirect behavior must be tested.

Enable strict export only when every active form, image, route, redirect, header, analytics, map, and hosting requirement has been proven compatible. See the official [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports).

## Official references

- [Vercel Git deployments](https://vercel.com/docs/git)
- [Vercel environments](https://vercel.com/docs/deployments/environments)
- [Vercel environment variables](https://vercel.com/docs/environment-variables)
- [Vercel domains](https://vercel.com/docs/domains)
- [Vercel SSL certificates](https://vercel.com/docs/domains/working-with-ssl)
- [Vercel logs](https://vercel.com/docs/logs)
- [Vercel deployment protection](https://vercel.com/docs/deployment-protection)
- [Next.js images](https://nextjs.org/docs/app/getting-started/images)
- [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
