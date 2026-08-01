# Repository Instructions

These instructions apply to the entire repository and are persistent requirements for future Codex sessions.

## Source of truth

- Read `docs/implementation-plan.md` completely before making changes.
- Treat that document as the approved architecture and implementation plan.
- Do not reconsider, replace, or materially expand the approved architecture unless a future task explicitly requests an architectural review.
- Follow the approved folder structure and implementation sequence where they apply.
- Preserve the reusable base template when creating client-specific versions. Client work should configure or extend the base without hard-coding one client's identity into reusable code.

## Required technology and architecture

- Use the latest patched stable Next.js 16.2.x release. Do not use canary, preview, or Next.js 16.3 releases unless a future architectural review explicitly approves them.
- Use React 19.
- Use the App Router under `src/app`.
- Use strict TypeScript.
- Use Tailwind CSS 4.3, with CSS custom properties for client-specific design tokens where appropriate.
- Use npm as the package manager.
- Use the current Next.js-compatible ESLint flat configuration.
- Use React Server Components by default.
- Add `"use client"` only when browser state, effects, browser-only APIs, or event-driven interactivity require it.
- Prefer static generation for marketing pages and service pages. Do not fetch static business content in the browser.
- Do not enable strict static export (`output: "export"`) unless the selected form, image, and hosting requirements support it.
- Keep the project compatible with Vercel and reasonably portable to other Next.js-compatible hosts.
- Use `next/image` and `next/font` appropriately. Provide explicit image dimensions or stable aspect ratios and useful alt-text treatment.
- Avoid unnecessary dependencies and client-side JavaScript.

## Content and configuration boundaries

- Store client-specific content in typed modules under `src/content`.
- Store shared TypeScript interfaces and content models under `src/types`.
- Keep services, FAQs, projects, testimonials, and other substantial content collections in focused typed modules rather than one oversized configuration file.
- Pass business content into reusable components through typed props.
- Do not place business names, phone numbers, email addresses, service areas, testimonials, credentials, or other client-specific wording directly inside reusable components.
- Make optional sections disappear cleanly when they are disabled or their content is empty. Do not render empty headings, navigation links, wrappers, or placeholder gaps.
- Isolate optional integrations behind typed configuration and documented environment variables.
- Clearly identify all placeholder content in code and documentation. Placeholder claims must never be presented as verified business facts.
- Do not invent reviews, ratings, licenses, insurance or bonding status, certifications, guarantees, addresses, years of experience, statistics, awards, customer counts, project counts, service areas, or customer claims.
- Do not generate thin, repetitive location pages. Add individual location pages only when each has genuinely useful local content.

## Dependency policy

- Do not add a CMS, database, UI framework, state-management package, animation library, form library, icon package, analytics package, image CDN SDK, or other optional platform unless the task demonstrates a clear need.
- Before adding any dependency, confirm that the platform or existing code cannot meet the requirement cleanly and that the dependency's ongoing maintenance cost is justified.
- Prefer platform features, semantic HTML, CSS, and small local utilities over packages.
- Do not add a full unit-testing framework solely to test static markup.

## Accessibility and responsive design

- Use semantic HTML and mobile-first responsive design.
- Target WCAG 2.2 AA accessibility principles.
- Preserve a logical heading hierarchy and appropriate document landmarks.
- Ensure all navigation, controls, dialogs, and forms work with a keyboard.
- Provide visible focus states and a skip-navigation link.
- Meet appropriate color contrast and touch-target requirements.
- Respect reduced-motion preferences and avoid autoplaying media.
- Do not convey essential information through color or images alone.
- Give form controls programmatic labels, instructions, accessible errors, and announced status messages.
- Use meaningful alt text for informative images and empty alt text for decorative images.
- Verify meaningful visual changes in a browser at mobile and desktop widths.
- For accessibility-sensitive changes, perform relevant keyboard and screen-reader smoke checks in addition to automated scans.

## Performance and SEO

- Keep marketing content statically rendered and minimize hydration.
- Optimize images and fonts; preload only the actual Largest Contentful Paint resource.
- Avoid autoplay video, oversized carousels, and initial-load third-party embeds.
- Lazy-load maps, videos, review widgets, and scheduling embeds behind a lightweight placeholder or user action when practical.
- Use the Next.js Metadata API and metadata file conventions for titles, descriptions, canonicals, Open Graph data, icons, `robots.txt`, and `sitemap.xml`.
- Keep preview deployments out of search indexes.
- Ensure structured data matches visible, verified content. Never create structured data from invented or unverified claims.
- Maintain consistent configured business identity and contact information across visible content and structured data.
- Aim for the Lighthouse and Core Web Vitals targets documented in `docs/implementation-plan.md`.

## Forms, security, and privacy

- Never commit secrets.
- Keep secrets in environment variables and provide placeholders only in `.env.example`.
- Never expose secret API keys through variables beginning with `NEXT_PUBLIC_`.
- Validate and constrain all form input at the trusted processing boundary, even if browser validation also exists.
- Do not collect sensitive personal or payment information through the standard lead form.
- Use spam controls appropriate to the selected form provider or server boundary, beginning with a honeypot and rate limiting where supported.
- Avoid `dangerouslySetInnerHTML`. If a future requirement appears to need it, stop and establish a safe sanitization and content-trust strategy first.
- Rely on React's normal escaping for untrusted text.
- Minimize third-party scripts and restrict permitted third-party origins through appropriate security headers and Content Security Policy.
- Keep form errors and logs free of secrets and unnecessarily exposed personal information.
- A browser-only application must never contain an email-delivery API secret. Use an approved external form provider or a trusted server boundary.

## Documentation

- Update documentation whenever configuration, setup, hosting, environment variables, content models, integrations, or the client-customization process changes.
- Keep `.env.example` synchronized with supported environment variables without including real credentials.
- Record any external provider required for forms, analytics, maps, scheduling, CMS, media, CRM, spam protection, monitoring, hosting, or search tooling.
- Keep client customization instructions focused on `src/content`, `src/types` when schemas change, `public/images`, design tokens, policies, and environment configuration.

## Verification and reporting

- After meaningful implementation work, run linting, TypeScript type checking, relevant tests, and a production build.
- Run focused checks during development and the full relevant verification set before declaring the work complete.
- Verify meaningful visual changes in a browser at representative mobile and desktop widths.
- Check keyboard behavior and automated accessibility results for affected user flows.
- Do not claim a test, build, audit, browser check, or validation passed unless the command or check was actually run successfully.
- Report the commands run, failures encountered, fixes made, and remaining limitations.
- If a required check cannot run, state exactly why and do not represent it as passing.
- Do not hide warnings or failures by weakening lint, type, accessibility, or test rules unless the task explicitly justifies and documents that decision.

## Scope discipline

- Implement only the pages, components, configuration, integrations, and tooling needed by the current task and the approved plan.
- Do not scaffold optional directories or integrations before they are needed.
- Keep changes small, typed, data-driven, accessible, and easy to customize for the next local-service client.
