# motion

## Overview

Scroll-reveal and entrance wrappers with no animation library: CSS for entrances above the fold, `IntersectionObserver` and `element.animate()` for the rest. Starting positions (`fadeUp`, `fadeIn`, `scaleIn`) come from `@/lib/motion`.

## Interface

- `Reveal({ children?, className?, id?, delay? = 0, immediate? = false, variants? = fadeUp, as? = 'div' })`. `[reveal.tsx:Reveal]`
- `RevealGroup({ ..., interval? = 0.08, delay? = 0, immediate? = false, as? = 'div' })`: staggers its direct `RevealItem` children, `interval` seconds apart. `[reveal.tsx:RevealGroup]`
- `RevealItem({ children?, className?, id?, variants? = fadeUp, as? = 'div' })`: plain markup carrying `data-reveal-from`; the group animates it. `[reveal.tsx:RevealItem]`
- `RevealOnScroll`: the client island behind the first two. Use `Reveal` or `RevealGroup` instead. `[reveal-on-scroll.tsx:RevealOnScroll]`
- `variants` is a CSS transform string (`Entrance`), the position the element enters from.

## Invariants

- `as` is one of `'div' | 'section' | 'ul' | 'ol' | 'li' | 'dl' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'article'`. `[reveal.tsx:Tag]`
- `reveal.tsx` has no `'use client'`: with `immediate`, and for every `RevealItem`, no JavaScript is sent. Immediate wrappers use the CSS classes `enter` and `enter-group` from `src/app/globals.css` and ignore `variants`.
- The server never sends hidden content. On the first load, only elements still below the fold are hidden (`data-reveal="hidden"`), after hydration. After a client navigation everything is hidden before the first paint and enters once in view. `[reveal-on-scroll.tsx:RevealOnScroll]`
- An element plays once, when it passes 80px above the bottom of the viewport. Anything jumped past plays too. `[../in-view.ts:watchView]`
- With reduced motion nothing is hidden or animated. `globals.css` also shows hidden elements in print and if the preference changes mid-visit.

## Side Effects

- Registers each scroll-in wrapper with the page's shared `IntersectionObserver` until it has played. `[../in-view.ts:watchView]`

## Verification

- Run: `pnpm verify` (runs `pnpm lint && pnpm typecheck && pnpm test && pnpm build`)
