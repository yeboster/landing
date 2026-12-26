# about

## Overview

Sections of the about page (hero, career, skills, principles) and the one-page CV that replaces them in print. Content comes from `@/content/about`, `highlightedProjects` (`@/lib/projects-data`) and `@/lib/site`.

## Interface

- `AboutHero()`: page title and introduction, with `PrintButton`, `Availability` and the LinkedIn link. `[about-hero.tsx:AboutHero]`
- `CareerSection({ caseStudies: string[] })`: `experience` as a table of jobs, then side projects (`highlightedProjects`, `sideWork`) beside `education`. Projects whose slug is in `caseStudies` link to their case study. `[career-section.tsx:CareerSection]`
- `SkillsSection()` and `PrinciplesSection()`: `skills` and `principles` from `@/content/about`. `[skills-section.tsx:SkillsSection]` `[principles-section.tsx:PrinciplesSection]`
- `PrintButton({ className })`: client component styled by the class names its server parent passes, labelled "Save résumé as PDF". `[print-button.tsx:PrintButton]`
- `PrintResume()`: the printed CV, in a `print-only` block: contact details, experience, side projects, skills and education. `[print-resume.tsx:PrintResume]`
- All exports are named. `'use client'` appears only in `print-button.tsx`.

## Invariants

- The printed CV must stay on one A4 page. The screen sections are hidden in print by the page, so new CV content has to be added to `PrintResume` too. `[print-resume.tsx:PrintResume]`
- `bare(url)` strips `^https?://(www\.|fr\.)?` before printing a URL. `[print-resume.tsx:bare]`
- `place` and `highlights` of a job render only when present. `[career-section.tsx:CareerSection]`

## Side Effects

- `window.print()` on click. `[print-button.tsx:PrintButton]`

## Verification

- Run: `pnpm verify`
