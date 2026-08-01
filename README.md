# Reusable Local-Business Website Template

A reusable, configuration-driven Next.js starter for appointment- and quote-based local service businesses. Client-specific content lives primarily in `src/content`, images in `public/images`, and deployment-specific values in environment variables.

The repository currently contains visibly labeled fictional placeholder content. Replace and verify every claim before launch.

## Responsibility guide

| Responsibility | Reasonable scope |
| --- | --- |
| **Nontechnical client** | Supply and approve accurate copy, hours, services, service areas, images, testimonials, credentials, legal policies, and account preferences. A client comfortable with Git may make simple reviewed content edits, but publishing should still follow the verification workflow. |
| **Developer** | Edit typed content, reusable code, images, and environment configuration; configure integrations; run checks; review diffs; and deploy approved changes. |
| **Hosting provider** | Provide the build/runtime environment, deployment controls, domain attachment, TLS/SSL provisioning, environment-variable storage, logs, and any supported rollback mechanism. |
| **External service** | Operate form delivery, analytics, scheduling, maps, Google Business Profile, and webmaster accounts. The client should normally own these accounts and grant only the access a developer needs. |

Never send passwords, API keys, or other secrets in the content questionnaire or commit them to the repository.

## Developer setup

Requirements:

- Node.js 20.9 or newer
- npm
- Git

Clone and start the project:

```bash
git clone <repository-url>
cd "Reusable Local-Business Website Template"
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development command uses the scaffold's supported Turbopack setup.

Install Playwright's Chromium browser before the first end-to-end test run:

```bash
npx playwright install chromium
```

Use `npm ci` for a reproducible install from `package-lock.json`. Use `npm install` only when deliberately changing dependencies and commit the resulting lockfile update.

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the local development server. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run strict TypeScript checking without emitting files. |
| `npm run validate:content` | Validate required business configuration and placeholder readiness. |
| `npm run test:unit` | Test configuration, form, metadata, and structured-data logic. |
| `npm run test:e2e` | Run Playwright browser and accessibility tests. |
| `npm run test` | Run unit and end-to-end tests. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the completed production build. |

Before handing off a meaningful change, run:

```bash
npm run lint
npm run typecheck
npm run validate:content
npm run test
npm run build
```

Production validation fails when placeholder mode or critical placeholder values remain. Development intentionally shows an obvious placeholder notice.

## Customize and hand off a client site

Start with the [new-client checklist](docs/new-client-checklist.md) and [content-collection questionnaire](docs/content-collection-questionnaire.md). The [handoff guide](docs/handoff-guide.md) is the operational manual for:

- updating identity, contact details, hours, services, areas, projects, images, testimonials, credentials, and calls to action;
- configuring form delivery, analytics, scheduling, maps, and Google Business Profile;
- setting environment variables, deploying, connecting a domain, checking SSL and metadata, submitting the sitemap, and recovering a previous version;
- identifying whether each step belongs to the client, developer, host, or an external provider.

Most client customization should require changes only to:

- `src/content`
- `public/images`
- `.env.local` and the host's environment-variable settings
- starter legal text, after appropriate professional review

Reusable page and component markup should not need client-specific edits. See the [client customization guide](docs/client-customization.md) for field-level instructions.

## Integrations

All optional integrations are disabled or inert until configured.

- **Forms:** The starter supports a replaceable external endpoint pattern and defaults to Formspree documentation. Development never claims delivery. See the [form setup guide](docs/form-setup.md).
- **Analytics:** Analytics is disabled by default. Supported patterns cover a privacy-focused script or Google Analytics without sending form-entered personal information. See the [analytics guide](docs/analytics-guide.md).
- **Scheduling, maps, and Google Business Profile:** Public URLs are stored in typed business configuration and their sections disappear when disabled or empty. See the [handoff guide](docs/handoff-guide.md#integration-updates).

Keep secrets only in environment variables that are not committed. Never expose a secret using a `NEXT_PUBLIC_` variable.

## Documentation

- [Implementation plan](docs/implementation-plan.md)
- [Client customization](docs/client-customization.md)
- [Developer and client handoff](docs/handoff-guide.md)
- [Vercel deployment and portability](docs/deployment-guide.md)
- [New-client checklist](docs/new-client-checklist.md)
- [Content-collection questionnaire](docs/content-collection-questionnaire.md)
- [Launch checklist](docs/launch-checklist.md)
- [Maintenance checklist](docs/maintenance-checklist.md)
- [Form setup](docs/form-setup.md)
- [Analytics](docs/analytics-guide.md)
- [Image guide](docs/image-guide.md)
- [SEO guide](docs/seo-guide.md)
- [Testing guide](docs/testing-guide.md)
- [Accessibility review](docs/accessibility-review.md)
- [Performance review](docs/performance-review.md)
- [Security review](docs/security-review.md)

Repository-wide maintenance rules are in `AGENTS.md`.
