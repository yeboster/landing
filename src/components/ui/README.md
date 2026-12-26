# ui

## Overview

Shared presentational primitives: buttons, the text link with an arrow, the availability line, the logo mark, and page and section headings. None has `'use client'`.

## Interface

- `type ButtonStyleProps = { variant?: Variant; size?: Size; className?: string }` and `buttonClasses({ variant = 'primary', size = 'md', className } = {}): string`. `[button.tsx:buttonClasses]`
- `Button(props: ButtonStyleProps & ButtonHTMLAttributes)` and `ButtonLink({ href, external?, variant?, size?, ...anchorProps })`. `[button.tsx:Button]` `[button.tsx:ButtonLink]`
- `ArrowLink({ href, about?, className?, children })`: an underlined text link followed by an arrow. `about` adds screen-reader text for a label that repeats on the page. `[arrow-link.tsx:ArrowLink]`
- `Availability({ className? })`: a dot and `site.availability.label`. `[availability.tsx:Availability]`
- `Mark({ className?, stroke? = 60, discClassName? = 'fill-brand', draw? = false })`: the logo as inline SVG. Decorative: always `aria-hidden`. `[mark.tsx:Mark]`
- `Section({ tone?: 'default' | 'subtle', ...htmlProps })`, `SectionTitle({ id?, action?, className?, children })` and `PageHeader({ id?, title, lead?, children?, className? })`. `[section.tsx:Section]` `[section.tsx:SectionTitle]` `[section.tsx:PageHeader]`

## Invariants

- `Variant` is `'primary' | 'secondary' | 'ghost' | 'light' | 'outline'`. `light` and `outline` are for the `poster` ground (the hero, the closing band, the footer). `[button.tsx:Variant]`
- `ButtonLink` renders a plain `<a>` when `external` is truthy or `href` matches `/^(https?:|mailto:)/`, else `next/link`. A new tab adds `target="_blank" rel="noopener noreferrer"` and the sr-only text " (opens in a new tab)". `[button.tsx:ButtonLink]`
- `Mark` takes its line colour from the text colour and its disc colour from `discClassName`. `og.tsx` in `src/lib` repeats its geometry, because Satori cannot render the component's classes. `[mark.tsx:Mark]`
- `PageHeader` renders the page's only `<h1>`; `SectionTitle` renders an `<h2>`. `[section.tsx:PageHeader]`

## Side Effects

- None.

## Verification

- Run: `pnpm verify`
