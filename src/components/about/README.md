# about

## Overview

Sections for the about page (hero, career, skills, principles, closing call to action) and the one-page CV that replaces them in print. Content comes from `@/content/about`, `highlightedProjects` (`@/lib/projects-data`) and `@/lib/site`. `HeroGlow` is also imported by `now/now-hero.tsx`.

## Interface

- `AboutHero()`: hero with facts, an "Open to" list (`site.engagements`), `PrintButton`, `HeroGlow` and `AvailabilityBadge`. `[about-hero.tsx:AboutHero]`
- `CareerSection({ caseStudies: string[] })`: `experience` on `TimelineRail`, beside side projects (`highlightedProjects`, `sideWork`) and `education`. Projects whose slug is in `caseStudies` link to their case study. `[career-section.tsx:CareerSection]`
- `PrinciplesSection()`: renders `principles` from `@/content/about`. `[principles-section.tsx:PrinciplesSection]`
- `SkillsSection()`: renders `skills` from `@/content/about`. `[skills-section.tsx:SkillsSection]`
- `AboutCta()`: contact and booking calls to action. `[about-cta.tsx:AboutCta]`
- `HeroGlow()`: `Aurora maxOffset={12}` with two `.aurora` blobs and a grid overlay. Its doc comment says it is shared by `/about` and `/now`. `[hero-glow.tsx:HeroGlow]`
- `PrintButton({ className })`: client component styled by the class names its server parent passes, labelled "Save résumé as PDF". `[print-button.tsx:PrintButton]`
- `PrintResume()`: the printed CV, in a `print-only` block: contact details, experience, side projects, skills and education. `[print-resume.tsx:PrintResume]`
- `TimelineRail({ children })`: draws the vertical rail, in brand colour by scroll position. CSS only (`.scroll-draw` in `src/app/globals.css`). `[timeline-rail.tsx:TimelineRail]`
- All exports are named. `'use client'` appears only in `print-button.tsx`.

## Invariants

- The printed CV must stay on one A4 page. The screen sections are hidden in print by the page, so new CV content has to be added to `PrintResume` too. `[print-resume.tsx:PrintResume]`
- `bare(url)` strips `^https?://(www\.|fr\.)?` before printing a URL. `[print-resume.tsx:bare]`
- Jobs are keyed `${job.org}-${job.period}`. `job.current` switches on the brand dot. `place` and `highlights` render only when present. `[career-section.tsx:CareerSection]`
- The rail animates only where `animation-timeline: view()` is supported and motion is allowed; otherwise it is fully drawn. `[src/app/globals.css]`

## Side Effects

- `window.print()` on click. `[print-button.tsx:PrintButton]`
- No other file in this directory has side effects. `[about-cta.tsx:AboutCta]` `[principles-section.tsx:PrinciplesSection]`

## Verification

- Run: `pnpm verify` (runs `pnpm lint && pnpm build`)
