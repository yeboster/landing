# now

## Overview

The `/now` route segment. It renders the "Now" page from `NowHero` and `FocusList` (in `src/components/now`) and provides its Open Graph image.

## Interface

- `[page.tsx:NowPage]` - default export. Renders `<main>` containing `NowHero`, `FocusList` and `ClosingBand`.
- `[page.tsx:metadata]` - `pageMetadata` (`src/lib/metadata.ts`) with `path: '/now'`, `title: 'Now'` and a `description` that interpolates `site.person` and `site.company`.
- `[opengraph-image.tsx:Image]` - default export. Returns `ogImage({ title: 'Now', subtitle: 'Current work, side projects and the stack I am using.' })`.
- `[opengraph-image.tsx:alt]`, `[opengraph-image.tsx:size]`, `[opengraph-image.tsx:contentType]` - `alt` is ``What ${site.person} is focused on now``. `size` and `contentType` are re-exported from `@/lib/og`.

## Invariants

- None

## Side Effects

- `[page.tsx:NowPage]` - None in this file.
- `[opengraph-image.tsx:Image]` - calls `ogImage` in `src/lib/og.tsx`, which reads the fonts in `src/lib/fonts` from disk.

## Verification

- Run: `pnpm verify`
