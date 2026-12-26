# about

## Overview

The `/about` route segment. It renders the About page, which also serves as the printable CV, and its Open Graph image. All visible content comes from components in `src/components/about`. Copy values come from `site` in `src/lib/site.ts`.

## Interface

- `[page.tsx:AboutPage]` - default export. Renders `<main>` containing `PrintResume`, then a `data-print="hide"` wrapper with `AboutHero`, `CareerSection caseStudies={caseStudySlugs()}`, `SkillsSection`, `PrinciplesSection` and `ClosingBand`, in that order.
- `[page.tsx:metadata]` - `pageMetadata` (`src/lib/metadata.ts`) with `path: '/about'`, `title: 'About'` and a `description` built from `site.person`, `site.role` and `site.company`.
- `[opengraph-image.tsx:Image]` - default export. Returns `ogImage({ title: 'About', subtitle })` from `@/lib/og`.
- `[opengraph-image.tsx:alt]`, `[opengraph-image.tsx:size]`, `[opengraph-image.tsx:contentType]` - `alt` is ``About ${site.person}``. `size` and `contentType` are re-exported from `@/lib/og`.

## Invariants

- `[page.tsx:AboutPage]` - on paper only `PrintResume` shows; everything on screen is inside the `data-print="hide"` wrapper.

## Side Effects

- `[opengraph-image.tsx:Image]` - calls `ogImage` in `src/lib/og.tsx`. That module reads the fonts in `src/lib/fonts` from disk at module load.
- `[page.tsx:AboutPage]` - `caseStudySlugs()` (`src/lib/projects.ts`) reads `src/content/projects` from disk.

## Verification

- Run: `pnpm verify`
