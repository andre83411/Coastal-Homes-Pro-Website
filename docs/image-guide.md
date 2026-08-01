# Image Guide

This project uses local, repository-managed images with `next/image` and typed
`ImageAsset` objects. Client media belongs under `public/images`; do not hotlink
stock-photo URLs, download copyrighted website images, or store external media
URLs in `src/content`.

## Required client images

Collect only images the client owns or has permission to publish:

- Primary logo, preferably as an SVG with outlined or bundled-safe typography.
- Alternate light or dark logo when the primary logo does not work on both
  backgrounds.
- Favicon or compact brand mark.
- One strong homepage hero image, when photography improves the page.
- One representative image for each service that needs visual explanation.
- Approved project images for every published project.
- Matched before-and-after images when a comparison is useful and truthful.
- Owner or team portraits only when the people shown have approved publication.
- A social-sharing image when social preview metadata is enabled.

The template works without service, project, team, or hero photography. Leave
optional image fields unset instead of adding irrelevant filler imagery.

## Directory organization

Use the directory that matches the image’s purpose:

```text
public/images/brand/     logos, hero media, favicons, social cards
public/images/services/  service-specific photography
public/images/projects/  project and before/after photography
public/images/team/      owner and team portraits
```

Keep source originals outside the production bundle when they are much larger
than the web-ready version. Only optimized delivery assets should be committed.

## Recommended source sizes and aspect ratios

| Use | Recommended source size | Preferred ratio |
| --- | --- | --- |
| Homepage hero | 1920×1080 to 2400×1350 | 16:9 or 3:2 |
| Service image | 1600×1067 | 3:2 |
| Project featured image | 1800×1200 | 3:2 |
| Project gallery image | 1600×1200 | 4:3 or 3:2 |
| Before/after pair | 1600×1200 each, identically framed | Matching 4:3 or 3:2 |
| Team portrait | 1200×1500 | 4:5 |
| Social-sharing image | 1200×630 | 1.91:1 |
| Logo | Natural vector dimensions or at least 2× rendered size | Brand-dependent |

Before-and-after pairs should use the same camera position, crop, orientation,
and dimensions whenever possible. Do not present unrelated viewpoints as a
direct comparison.

## WebP, AVIF, and source formats

Next.js is configured to deliver optimized AVIF and WebP variants when the
browser supports them. High-quality JPEG, PNG, WebP, or AVIF files can be used
as local source assets; SVG remains appropriate for trusted, client-owned logos.

- Use JPEG, WebP, or AVIF for photographic source files.
- Use PNG only when lossless detail or transparency is genuinely needed.
- Use SVG for simple, trusted brand artwork—not arbitrary downloaded graphics.
- Preserve an archival original outside `public` before destructive resizing.

AVIF often produces the smallest file but can take longer to encode. WebP has
broad tooling support and is a practical default for manually prepared assets.
The Next.js optimizer handles final format negotiation at delivery time.

## Compression guidance

- Remove unnecessary metadata, including camera GPS data, before committing.
- Resize to the largest useful display size rather than uploading camera-sized
  originals.
- Aim for roughly 150–350 KB for common service and project images.
- A large hero may reach roughly 350–600 KB when visual quality requires it.
- Logos and small graphics should usually remain well below 100 KB.
- Inspect edges, faces, tools, textures, and gradients after compression; size
  targets are guidelines, not reasons to ship visible artifacts.

Do not upscale a small source merely to meet the recommended dimensions.

## Naming conventions

Use descriptive lowercase kebab-case filenames. Include the subject and purpose;
for project sequences, include a stable project slug and view.

Good examples:

```text
brand/example-home-services-logo.svg
brand/example-home-services-hero.webp
services/interior-wall-painting.webp
projects/lakeside-deck-repair-before.webp
projects/lakeside-deck-repair-after.webp
team/jordan-lee-owner.webp
```

Avoid `IMG_4832.jpg`, `final-final.png`, spaces, uppercase letters, client
addresses, customer names, and filenames that make unsupported claims.

## Typed `ImageAsset` configuration

Every configured image supplies stable intrinsic dimensions:

```ts
const image = {
  src: "/images/services/interior-wall-painting.webp",
  alt: "Painter applying a neutral finish to a residential living-room wall",
  width: 1600,
  height: 1067,
  isPlaceholder: false,
  focalPoint: { x: 58, y: 45 },
} satisfies ImageAsset;
```

Set `decorative: true` and `alt: ""` only when an image adds no information and
nearby text already provides everything needed. Runtime validation rejects an
empty alternative text value for an informative image and rejects non-empty
alternative text for an explicitly decorative image.

The configured width and height must match the source file’s intrinsic pixel
dimensions. `ResponsiveImage` derives a stable aspect ratio from them, preventing
layout shift while the image loads.

## Alternative-text guidance

- Describe the useful visual information, not every object in the frame.
- State the service, condition, result, or person when that context matters.
- For before-and-after images, describe the distinct visible state in each alt.
- Do not begin with “image of” or repeat an adjacent caption word for word.
- Do not place keywords, business claims, customer names, or locations in alt
  text unless they are accurate and genuinely needed to understand the image.
- Use `alt: ""` with `decorative: true` for purely decorative media.
- Keep important instructions, labels, prices, and calls to action as HTML text,
  never solely embedded in an image.

## Hero-image recommendations

Choose a clear, authentic image that quickly supports what the business does.
Avoid busy collages, tiny text, dramatic filters, and imagery that implies a
credential, customer, location, or project that cannot be verified.

Only pass `priority` to `ResponsiveImage` when the image is above the fold and
is the likely Largest Contentful Paint element. All other images remain lazy
loaded. On small screens, use a normal responsive image rather than a heavy
full-viewport background image.

The homepage supports omitting `homepage.hero.image` entirely. The text and
actions remain complete without photography.

## Replacing every placeholder

1. Inventory files under all four `public/images` directories.
2. Replace the placeholder logo and update `identity.logo` dimensions and alt.
3. Replace or remove `homepage.hero.image` and `pages.about.image`.
4. Add approved `image` objects to services that need photography.
5. Add only genuine, approved project images to `src/content/projects.ts`.
6. Configure `beforeAfter` only for a truthful, matched pair.
7. Add approved team images to the corresponding owner or team records.
8. Replace any configured social-sharing image.
9. Set `isPlaceholder: false` only after rights, content, dimensions, crop, and
   alternative text have been reviewed.
10. Search for remaining placeholders:

```bash
rg -n "placeholder|isPlaceholder: true" public/images src/content
```

11. Run `npm run lint`, `npm run typecheck`, and `npm run build`, then visually
    review mobile and desktop layouts.

Delete unused placeholder files only after no content object references them.

## When an external image CDN might be appropriate

The starter does not need an image CDN. Consider one only when the project gains
client-managed uploads, a very large media library, frequent transformations,
multiple delivery regions with measurable media latency, or asset governance
that repository-managed files cannot support. Evaluate operational cost,
privacy, retention, migration, and vendor lock-in before adding one. Cloudinary
or another CDN should never be added merely to serve a modest set of local
marketing images.
