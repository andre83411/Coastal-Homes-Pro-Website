# SEO and Local Search Guide

This starter generates metadata and structured data from typed repository content. It does not guarantee rankings, indexing, local-pack placement, or rich results; search engines make those decisions independently.

## Information required from each client

Before launch, collect and verify:

- Public business name and legal name when the legal name should be published.
- Accurate short and long business descriptions.
- Production HTTPS domain, public phone, email, and website URL.
- Whether the business is service-area only, has a public storefront, or is a hybrid.
- A complete public address only when customers can visit it and the client wants it published.
- Actual service areas, business hours, and enabled services with useful descriptions.
- The most specific supported Schema.org business type that accurately describes the company.
- Approved logo, square favicon, and optional 1200-by-630 social-sharing image.
- Real social profile and Google Business Profile URLs.
- Verified ratings, review counts, coordinates, and price-range wording only when appropriate to publish.

Never infer an address, coordinates, price range, rating, review count, license, or credential from generic business information.

## Repository configuration

Edit `businessConfig.seo` in `src/content/business.ts`:

- `siteUrl` is the production origin used for every canonical, sitemap entry, and structured-data identifier. Do not use a preview URL.
- `defaultTitle` and `defaultDescription` describe the homepage.
- `titleTemplate` must contain `%s`; child page titles replace that token.
- `locale` uses Open Graph format, such as `en_US`.
- `socialSharing` contains the default social title, description, and optional typed image.
- `indexing.allowIndexing` and `indexing.allowFollowing` remain `false` until launch approval.
- `indexing.blockPreviewDeployments` should normally remain `true`.
- `localBusiness.schemaType` selects the accurate supported Schema.org subtype.
- `localBusiness.locationModel` is `service-area`, `storefront`, or `hybrid`.
- `localBusiness.geo` and `localBusiness.priceRange` are optional and must be verified.

Storefront and hybrid configurations require `contact.address`. Service-area-only structured data deliberately omits the address. Missing optional data is omitted from JSON-LD instead of receiving fabricated defaults.

Page titles and descriptions are defined beside each page through `createPageMetadata`. Service pages derive unique metadata from `src/content/services.ts`. A new indexable route needs an original title, description, canonical path, visible breadcrumb trail, and appropriate sitemap entry.

## Canonical URLs and previews

Canonicals always resolve against `seo.siteUrl`, so local, branch, and preview hostnames do not become canonical URLs. The site stays non-indexable when:

- `contentStatus` is `placeholder`;
- `indexing.allowIndexing` is `false`;
- the runtime is a recognized preview environment and preview blocking is enabled; or
- a route is explicitly marked `noIndex`.

The placeholder starter emits `noindex`, disallows crawling in `robots.txt`, and returns an empty sitemap until configuration is verified and indexing is deliberately enabled. Privacy, terms, thank-you, disabled projects, disabled service areas, and the development style guide are excluded from the sitemap.

## Open Graph, sharing, and icons

Set `seo.socialSharing.image` to a local `ImageAsset` for link previews. Use an original, client-approved landscape image, normally 1200 by 630 pixels, with concise alternative text. When no image is configured, the starter omits `og:image` and uses a summary card rather than shipping a generic image.

Set `identity.favicon` to a square local asset. Until then, icon metadata falls back to the configured logo; that development fallback should be replaced before launch. The generated web manifest uses the same typed identity and brand colors.

## Structured data behavior

For verified content, the site emits:

- One LocalBusiness object using the configured subtype and location model.
- Service objects on enabled service-detail pages.
- BreadcrumbList objects wherever the visible breadcrumb trail appears.
- FAQPage objects only when the same questions and complete answers are visibly rendered on that page.

Missing properties are omitted. Aggregate rating markup appears only when both a real average rating and a positive real review count are configured. Do not add reviews or ratings solely to pursue a rich result. Google restricts self-serving review snippets for LocalBusiness and Organization pages, and valid markup never guarantees enhanced presentation.

When `contentStatus` is `placeholder`, all JSON-LD is suppressed. Placeholder services and FAQ items are also excluded from their respective structured-data types even if a developer accidentally marks the overall configuration verified.

After replacing placeholders, test representative URLs with [Schema.org Validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results). These are syntax and eligibility checks, not ranking predictions.

## Google Business Profile connection

Claim or verify the client’s real [Google Business Profile](https://www.google.com/business/). Keep the public name, category, phone, website, hours, service areas, and storefront visibility consistent with the website. Add its URL to `integrations.googleBusinessProfileUrl` so it can be linked visibly and included as an identity reference. Manage reviews through the profile; do not copy or manufacture them without client approval and attribution.

## Google Search Console

1. Add a domain property in [Google Search Console](https://search.google.com/search-console/).
2. Complete DNS verification with the client’s DNS provider.
3. Confirm the production canonical domain and HTTPS redirects.
4. Submit `https://client-domain.example/sitemap.xml` after the site becomes indexable.
5. Inspect the homepage and representative service URLs.
6. Monitor indexing, Core Web Vitals, enhancements, manual actions, and security reports.

## Bing Webmaster Tools

Add and verify the domain in [Bing Webmaster Tools](https://www.bing.com/webmasters/), then submit the same sitemap URL. Importing a verified Search Console property may be available; follow the account’s current options. Review crawl, index, and site-scan reports after deployment.

## Service-area SEO strategy

Use the service-area page to describe genuine overall coverage in plain language and list only configured places. Reinforce that coverage naturally on relevant service pages and in the Google Business Profile. Real local proof—such as approved projects, travel limitations, scheduling details, or service-specific constraints—is more valuable than repeated place names.

Do not mass-produce city pages. Thin pages that only swap place names create a poor experience and can resemble doorway pages. Add a location page only when the client can supply substantial, genuinely location-specific information and the route receives a separate content review.

## Image SEO

- Use client-owned or properly licensed local files; never hotlink images.
- Use descriptive filenames and accurate alternative text for informative images.
- Leave alternative text empty for decorative images.
- Keep visible text in HTML rather than embedding essential copy in images.
- Configure explicit dimensions, stable aspect ratios, and responsive sizes.
- Mark the hero image as priority only when it is the likely Largest Contentful Paint element.
- Replace every placeholder asset before enabling indexing.

See `docs/image-guide.md` for the complete media workflow.

## Sitemap verification

After enabling indexing on a verified production configuration:

1. Open `/sitemap.xml` and confirm every URL uses the production origin.
2. Confirm every enabled service appears once.
3. Confirm disabled and unknown service slugs do not appear.
4. Confirm projects and service areas appear only when enabled with content.
5. Confirm thank-you, style-guide, privacy, and terms routes are absent.
6. Open `/robots.txt` and confirm it allows production crawling and names the production sitemap.

## Launch SEO checks

- Remove or approve every placeholder marker and set `contentStatus` to `verified`.
- Verify identity, contact details, hours, services, service areas, and public address behavior.
- Replace the logo, favicon, social image, and all visible placeholder images.
- Review every title and description for accuracy and duplication.
- Confirm `seo.siteUrl` is the final HTTPS production origin.
- Keep preview blocking enabled; enable production indexing only after approval.
- Check canonical, robots, Open Graph, and social metadata on representative pages.
- Validate LocalBusiness, Service, Breadcrumb, and visible FAQ JSON-LD.
- Check the sitemap and submit it to Google and Bing.
- Connect and reconcile the Google Business Profile.
- Verify semantic internal navigation and links.
- Review mobile usability, accessibility, Core Web Vitals, and performance.
- Recheck indexing and crawl reports after launch.
