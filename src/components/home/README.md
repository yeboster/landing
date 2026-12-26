# home

## Overview

Sections for the home page and the static copy they render. `data.ts` builds that copy from `site` (`@/lib/site`) and `timeline` (`@/content/about`), and the section components compose shared primitives from `src/components` (`Aurora`, `DotGrid`, `TerminalCard`, `GithubStats`, `TiltCard`, `ui/*`, `motion/reveal`).

## Interface

- `Hero()`: no props. Renders `HeroStage labelledBy="hero-title"` and `RotatingText` with `specialisms`. `[hero.tsx:Hero]`
- `HeroStage({ children, labelledBy? })`: client component. Renders `Aurora` and a `DotGrid`, and forwards pointer coordinates to the grid. `[hero-stage.tsx:HeroStage]`
- `Highlights()`: each of `site.engagements` with its `proof`, as a `dl`. `[highlights.tsx:Highlights]`
- `SelectedWork({ caseStudies: string[] })`: the current job at full width, then `highlightedProjects` from `@/lib/projects-data`. `[selected-work.tsx:SelectedWork]`
- `AfterHours()`: side work with `GithubStats`, beside `TerminalCard`. `[after-hours.tsx:AfterHours]`
- `ClosingCta()`: shows contact and booking calls to action. `[closing-cta.tsx:ClosingCta]`
- `TagList({ tags: readonly string[], className? })`. `[tag-list.tsx:TagList]`
- Data constants: `city`, `specialisms`, `proof`, `currentWork`. `[data.ts:city]` `[data.ts:specialisms]` `[data.ts:proof]` `[data.ts:currentWork]`
- All exports are named. Only `hero-stage.tsx` has `'use client'`.

## Invariants

- `city` is `site.location.split(',')[0]`. `[data.ts:city]`
- `proof` is keyed by the entries of `site.engagements`: adding or renaming one fails the type check until it has a proof line. `[data.ts:proof]`
- `currentWork.entry` is the `current` entry of `timeline` (`@/content/about`), so the home page and the CV describe the job in the same words. Without a current entry the card is not rendered. `[data.ts:currentWork]`
- Below `md` the terminal is hidden with CSS, so it never boots there. `[after-hours.tsx:AfterHours]`
- `SelectedWork` makes each card one link: a project goes to `/portfolio/${project.slug}` when its slug is in `caseStudies`, else to `/portfolio`; the company card goes to `/about`. `[selected-work.tsx:SelectedWork]`
- `ClosingCta` renders `ButtonLink href={site.booking}` without checking that `site.booking` is set. (`contact/contact-aside.tsx` does check it.) `[closing-cta.tsx:ClosingCta]`
- `githubHandle` is `site.socials.github` with `^https?://` removed. `[after-hours.tsx:githubHandle]`

## Side Effects

- `HeroStage` calls `dotGridRef.current?.setPointer(x, y)` on mouse move and `setPointer(null, null)` on mouse leave. `[hero-stage.tsx:HeroStage]`
- No file in this directory fetches data, sets timers, or uses storage. Any network access comes from the child `GithubStats` (see [../README.md](../README.md)). `[after-hours.tsx:AfterHours]`

## Verification

- Run: `pnpm verify` (runs `pnpm lint && pnpm build`)
