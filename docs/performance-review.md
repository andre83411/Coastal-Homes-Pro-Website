# Production performance review

Review date: July 31, 2026

This review uses the approved Lighthouse and Core Web Vitals goals as targets, not guarantees. It does not invent Lighthouse scores or field metrics. The current placeholder site has not been deployed on production hosting with final images and integrations, so production Lighthouse and Chrome UX Report results do not yet exist.

## Targets

- Representative mobile Lighthouse Performance score: at least 90.
- Lighthouse Accessibility, Best Practices, and SEO scores: at least 95.
- Largest Contentful Paint (LCP): under 2.5 seconds at the 75th percentile.
- Interaction to Next Paint (INP): under 200 milliseconds at the 75th percentile.
- Cumulative Layout Shift (CLS): under 0.1 at the 75th percentile.

These targets must be verified again against a deployed production URL. Localhost timings and build artifact sizes are diagnostic measurements, not substitutes for Lighthouse or real-user monitoring.

## Tools used

- Next.js 16.2.12 production build with Turbopack.
- Source and build-output inspection using `rg`, filesystem size reporting, and the generated `.next` artifacts.
- The in-app Chromium browser's production-page asset inventory, DOM inspection, responsive viewport control, and console log inspection.
- Local `curl --compressed` requests against `next start` for response status, transfer size, time to first byte, total response time, content negotiation, and cache headers.
- Node.js `zlib.brotliCompressSync` to estimate Brotli sizes for generated JavaScript and CSS. These are compression estimates, not recorded network transfer sizes.
- `npm ls`, `npm explain`, and `npm prune` for direct and installed dependency review.
- Visual comparison of the original PNG and converted WebP placeholder hero.

Lighthouse was not installed or run. The available in-app browser performance surface did not expose navigation timing, LCP, layout-shift, Event Timing, CPU throttling, or network throttling. Therefore this review records no Lighthouse score and no numeric LCP, INP, or CLS result.

## Routes tested

- `/`
- `/services`
- `/services/placeholder-home-repairs`
- `/contact`

The production build also confirmed that all 18 application routes were prerendered as static content or generated with `generateStaticParams`.

## Actual measurements obtained

### Local production responses

The following measurements came from one final localhost `next start` run using compressed responses. They demonstrate output size and basic server behavior only; localhost removes real network latency and is not a mobile performance simulation.

| Route | Status | Local TTFB | Local total | Downloaded HTML |
| --- | ---: | ---: | ---: | ---: |
| `/` | 200 | 35.538 ms | 35.882 ms | 10,375 B |
| `/services` | 200 | 15.586 ms | 15.859 ms | 7,277 B |
| `/services/placeholder-home-repairs` | 200 | 36.879 ms | 37.057 ms | 7,853 B |
| `/contact` | 200 | 14.320 ms | 14.672 ms | 8,780 B |

### Generated client assets

On the final production homepage, Chromium observed:

- 8 JavaScript files.
- 1 stylesheet.
- 2 distinct image resources during the inspected state.
- 0 web-font files.
- 0 video files.
- 0 external scripts.
- 0 iframes.
- 0 console errors.

The eight observed initial JavaScript files totalled 546,565 B uncompressed and approximately 135,786 B using a local Brotli estimate. The generated Tailwind stylesheet was 32,747 B uncompressed and approximately 5,888 B using the same Brotli estimate.

These totals include React, Next.js routing/runtime code, `next/image`, active desktop and mobile navigation, and code reachable through production route prefetching. They are not a parsed-code or main-thread execution measurement.

### Images

- Original placeholder hero: 2,132,356 B PNG at 1821 by 864 pixels.
- Replacement placeholder hero: 131,330 B WebP at the same dimensions, a reduction of approximately 93.8% in the source asset.
- Negotiated Next.js AVIF at 640 pixels: 23,184 B.
- Negotiated Next.js AVIF at 1200 pixels: 47,627 B.
- The logo is a 712 B local SVG.

At a 390 by 844 CSS-pixel browser viewport, the placeholder hero requested the 640-pixel image candidate, retained a stable rendered box, and the page had no horizontal overflow. The placeholder hero starts around 707 CSS pixels from the top in the inspected mobile layout. A later browser diagnostic identified it as the tested page's LCP element, so it remains the single prioritized content image.

### Caching

- Generated static JavaScript uses `public, max-age=31536000, immutable`.
- The statically rendered homepage returned `s-maxage=31536000` from the local Next.js production server.
- The optimized image response returned `public, max-age=14400, must-revalidate` and varied on `Accept`.
- The unhashed public logo returned `max-age=0`, allowing safe revalidation after a client replaces the file at the same path.

No custom cache layer was added. The existing static output and framework defaults are sufficient for the starter and avoid premature invalidation complexity.

## Problems found

### Oversized placeholder source image

The placeholder hero was a 2.1 MB PNG. Although `next/image` produced smaller delivery variants, the original enlarged the repository and deployment artifact and would be expensive if ever requested directly.

### Over-broad image priority

The header logo and placeholder hero were both marked for priority loading on every route or viewport. The small logo is not a likely LCP resource, and the placeholder hero is not reliably the LCP element on mobile. Multiple unconditional priorities can compete with more important resources.

### Optional analytics provider code on the initial path

The disabled analytics layer did not load an external provider script, but the provider components and `next/script` support code remained reachable from an initial shared client chunk. This increased the default client path even though analytics was configured as `none`.

### Moderate framework JavaScript baseline

The final observed homepage JavaScript is approximately 135.8 KB under the local Brotli estimate. Most visible content is server-rendered, but the App Router runtime, accessible mobile dialog, active desktop navigation, `next/image`, and link prefetching still produce a meaningful mobile JavaScript cost. This should be watched with final content and hosting rather than addressed by removing useful navigation or accessibility behavior.

### Automatic route prefetch activity

The browser observed RSC route-prefetch requests for visible internal links, including repeated destinations rendered in the header, body, mobile controls, and footer. This improves subsequent navigation but consumes some idle mobile bandwidth. The review did not disable framework prefetching without throttled Lighthouse evidence showing a material regression; that tradeoff should be revisited on the deployed client site if initial-load contention appears.

## Changes made

- Converted `placeholder-home-service-hero.png` to `placeholder-home-service-hero.webp` and removed the obsolete PNG after visual verification.
- Updated typed content and customization documentation to reference the WebP asset.
- Removed unconditional priority loading from the header logo.
- Retained priority for the single hero image after the browser identified it as the tested LCP element. Configurations with no hero image continue to render without an image preload.
- Split Google Analytics and Plausible provider components behind `React.lazy` and `Suspense`. Provider-specific script code now loads only when that provider is configured and consent permits it.
- Kept analytics disabled by default; the final browser inspection loaded no external analytics script.
- Rebuilt and rechecked the production asset path. The observed initial script count decreased from 9 to 8 and the estimated Brotli total decreased from approximately 140,812 B to 135,786 B.
- Pruned the installed npm tree and reviewed every direct dependency. No unused direct dependency remained to remove: runtime packages support Next.js/React, build packages support TypeScript/Tailwind/ESLint, and Playwright/axe/tsx support the approved test layer.

## Architecture findings

### Server and client boundaries

Marketing pages, service pages, content sections, metadata, structured data, navigation data, image configuration, and business content remain Server Components or server-side modules. Static business content is imported from typed repository modules and is never fetched in the browser.

Client Components are limited to behavior that needs browser APIs or interaction:

- Mobile navigation dialog state, Escape handling, body scroll, and focus management.
- Desktop active-route state via `usePathname`.
- Contact-form validation, provider submission, and status focus.
- Optional analytics consent and event handling.
- The App Router error boundary.

The desktop active-route client boundary could be removed only by giving up or redesigning accurate active navigation state. That accessibility and orientation benefit is retained.

### Fonts and layout stability

The starter uses a local system font stack and loads no font files, avoiding font network requests, font-display swaps, and font-related layout movement. Typed images provide intrinsic dimensions or stable aspect ratios. `next/image` supplies responsive candidates. The header retains explicit image dimensions and stable sizing.

### Tailwind

Tailwind 4 generates one 32,747 B production stylesheet for the current routes. No runtime Tailwind JavaScript is shipped. No separate CSS framework is installed.

### Third-party and optional integrations

- Analytics is disabled by default. Configured provider scripts use `afterInteractive` and provider components are lazy-loaded after the consent/configuration gate.
- Scheduling is a normal external link, not an embedded widget.
- Review-platform access is a normal external link, not a widget.
- No video, autoplay media, review widget, chat widget, or CMS script exists.
- The optional map uses a native lazy-loaded iframe and is absent when no map URL is configured. For a heavy real map provider—especially if positioned near the initial viewport—a plain map link or accessible click-to-load placeholder should be preferred before launch.

### Static generation and metadata

The final build generated 18 static/SSG routes. Enabled service slugs are produced with `generateStaticParams`; unknown slugs remain outside the build. Metadata, sitemap, robots directives, and structured data are generated server-side from typed content, with no client fetching or hydration requirement.

## Remaining risks

- No mobile Lighthouse score was obtained, so the 90/95 score targets have not been verified.
- No LCP, INP, or CLS value was obtained. Localhost response timings must not be presented as Core Web Vitals.
- JavaScript file size does not measure parse, compile, hydration, or main-thread execution time. A throttled production Lighthouse trace is still required.
- The framework's visible-link prefetching may consume additional mobile bandwidth. Measure before changing it, because disabling it also slows subsequent navigation.
- The contact page necessarily hydrates more application logic than static pages. Its provider success/failure behavior must be tested on the deployed origin.
- Public unhashed assets revalidate rather than receiving immutable caching. This is intentional for easy client replacement; deployment-specific CDN behavior should be verified.
- The default Next.js image cache duration is conservative. Increase it only when the hosting and client image-replacement workflow can tolerate longer-lived derivatives.
- Lighthouse accessibility and SEO targets remain separate from the existing axe regression checks and metadata source review.

## Items dependent on final client images or integrations

- Re-evaluate hero priority after final client content changes the mobile composition. Keep it prioritized only while the hero remains the likely LCP candidate.
- Compress final client photographs before committing them, supply accurate dimensions and `sizes`, and verify AVIF/WebP output at actual breakpoints.
- Run representative mobile Lighthouse tests against the deployed production domain with final images, content, caching, TLS, CDN, and redirects.
- Collect field Core Web Vitals after sufficient real traffic; use the 75th percentile rather than a single lab run.
- Measure any enabled Plausible or Google Analytics script separately, with the real consent mode.
- Prefer direct scheduling and review links. If a client insists on an embed, load it after explicit user action and remeasure.
- Use a link or click-to-load map treatment when a real provider iframe is heavy or near the initial viewport.
- Recheck LCP, INP, CLS, total blocking time, request chains, and third-party main-thread cost whenever maps, chat, CRM widgets, review widgets, video, analytics, or scheduling embeds are introduced.
