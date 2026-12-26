# chrome

## Overview

Site-chrome pieces: the navigation link lists with their active-path rule, the buttons and hint that open the command palette, and the closing invitation above the footer.

## Interface

- `type NavLink = { href: string; label: string }`. `[nav-config.ts:NavLink]`
- `primaryNav(hasPosts: boolean): NavLink[]`: Work `/portfolio`, About `/about`, Writing `/writing` (Now `/now` until a post is published), Contact `/contact`. `[nav-config.ts:primaryNav]`
- `footerNav: NavLink[]`: Work, About, Writing, Now `/now`, Résumé (`site.resumePath`), Contact. `[nav-config.ts:footerNav]`
- `isActivePath(pathname, href): boolean`. `[nav-config.ts:isActivePath]`
- `PaletteTrigger({ variant?: 'field' | 'icon', className? })`: the default variant is `'field'`. `[palette-trigger.tsx:PaletteTrigger]`
- `PaletteHint({ className?, children? })`: renders `children` (default `'press'`), then a `<kbd>` with `⌘ K` (`Ctrl K` on non-Apple user agents), then "to search". `[palette-trigger.tsx:PaletteHint]`
- `ClosingBand({ title?, about? })`: the invitation that ends every page but `/contact` and the 404. It shares the footer's plum ground. `about` is a project slug and makes the button link to `/contact?about=<slug>`. Hidden in print. `[closing-band.tsx:ClosingBand]`
- `palette-trigger.tsx` is a client component (`'use client'`).

## Invariants

- `isActivePath`: for `href === '/'` the path must equal `'/'` exactly. Otherwise it matches `pathname === href || pathname.startsWith(`${href}/`)`. `[nav-config.ts:isActivePath]`
- `Shortcut` renders both `⌘` and `Ctrl`. The `ctrl-key` class on `<html>` picks one; the inline script in `app/layout.tsx` sets it before first paint when the user agent is not Apple's, so nothing shifts after hydration. `[palette-trigger.tsx:Shortcut]`
- The `'field'` variant sets `aria-keyshortcuts="Meta+K Control+K"`. Both variants set `aria-haspopup="dialog"`. `[palette-trigger.tsx:PaletteTrigger]`

## Side Effects

- Both `PaletteTrigger` and `PaletteHint` call `openCommandPalette()` from `@/components/command-palette-store`, which changes the global palette store. `[palette-trigger.tsx:PaletteTrigger]` `[palette-trigger.tsx:PaletteHint]`

## Verification

- Run: `pnpm verify` (runs `pnpm lint && pnpm build`)
