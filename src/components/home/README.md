# home

## Overview

Sections of the home page. They compose primitives from `src/components/ui`, the project components from `src/components/portfolio`, `TerminalCard` and `GithubStats`.

## Interface

- `Hero()`: the name, the pitch and the next steps on the `poster` ground, over the logo at poster size. `[hero.tsx:Hero]`
- `Services()`: each of `site.engagements` with its `proof`, as a `dl`. `[services.tsx:Services]`
- `Work({ caseStudies: string[] })`: the current job (`DayJob`), then the `highlightedProjects` whose slug is in `caseStudies`. `[work.tsx:Work]`
- `AfterHours()`: side work with `GithubStats`, beside `TerminalCard`. `[after-hours.tsx:AfterHours]`
- `proof`. `[data.ts:proof]`
- All exports are named. None has `'use client'`.

## Invariants

- The hero drawing is placed from the name's font size (`--name`), never from the window, so its lines cannot cross the letters: above the name on phones, beside it from `sm`. The factor `3.25` is the width of "Vaccari" in font sizes; measure it again if the name or typeface changes. `[hero.tsx:Hero]`
- The mark draws itself with the first paint (`.mark-draw`) and turns 90 degrees with the scroll (`.mark-turn`), from an 8 to an infinity sign. Both are CSS in `src/app/globals.css`; with reduced motion, or without scroll timelines, it stays upright. `[hero.tsx:Hero]`
- `proof` is keyed by the entries of `site.engagements`: adding or renaming one fails the type check until it has a proof line. `[data.ts:proof]`
- Below `md` the terminal is hidden with CSS, so it never boots there. `[after-hours.tsx:AfterHours]`

## Side Effects

- None in these files. Network access comes from the child `GithubStats` (see [../README.md](../README.md)).

## Verification

- Run: `pnpm verify`
