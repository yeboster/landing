# portfolio

## Overview

The `/portfolio` route segment, titled "Work". It lists projects from `projects` in `src/lib/projects-data.ts`. Projects whose slug appears in `caseStudySlugs()` (`src/lib/projects.ts`) come first, with their diagram; the rest are rows. The page also contains the current job, the stack grid and the closing band. Individual case-study pages live in the `[slug]` child.

## Interface

- `[page.tsx:PortfolioPage]` - default export. Renders `PageHeader`, `DayJob`, a wide `ProjectFeature` per project with a case study, `ProjectRows` with the others, `StackGrid` and `ClosingBand`.
- `[page.tsx:metadata]` - `pageMetadata` (`src/lib/metadata.ts`) with `path: '/portfolio'`, `title: 'Work: projects and case studies'` and a `description`.
- `[opengraph-image.tsx:Image]` - default export. Returns `ogImage({ title: 'Selected work', subtitle })`.
- `[opengraph-image.tsx:alt]`, `[opengraph-image.tsx:size]`, `[opengraph-image.tsx:contentType]` - `alt` is ``${site.person} — Selected work``. `size` and `contentType` are re-exported from `@/lib/og`.
- `[slug]`: [./[slug]/README.md](./[slug]/README.md) - the dynamic case-study page (`/portfolio/[slug]`) and its Open Graph image.

## Invariants

- `[page.tsx:PortfolioPage]` - every project appears once, in the order of `projects`: as a feature when it has a case study, else as a row.
- `[page.tsx:metadata]` - goes through `pageMetadata`, which restates the canonical URL, the RSS feed link, `openGraph` and `twitter` that would otherwise be the root layout's.

## Side Effects

- `[page.tsx:PortfolioPage]` - `caseStudySlugs` in `src/lib/projects.ts` reads Markdown files from `src/content/projects` with `readdirSync` and `readFileSync`.
- `[opengraph-image.tsx:Image]` - `ogImage` in `src/lib/og.tsx` reads the fonts in `src/lib/fonts` from disk.

## Verification

- Run: `pnpm verify`
