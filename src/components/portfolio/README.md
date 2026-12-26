# portfolio

## Overview

Components of the work index and the case-study pages: the current job, projects with a case study, smaller projects, the diagrams, case-study facts and navigation. Project and case-study data come from `@/lib/projects-data` and `@/lib/projects`; `data.ts` holds the local `skills` and `profiles` lists.

## Interface

- `DayJob()`: the current job from `timeline` in `@/content/about`, linking to `/about`; `null` when no entry is `current`. `[day-job.tsx:DayJob]`
- `ProjectFeature({ project, wide? = false })`: a project with a case study, its diagram above its text, or beside it when `wide`. `[project-feature.tsx:ProjectFeature]`
- `ProjectRows({ projects })`: projects without a case study, then `profiles`, one row each. `[project-rows.tsx:ProjectRows]`
- `ProjectDiagram({ slug, className? })`: how a project works, drawn from the logo's discs and curves. `[project-diagram.tsx:ProjectDiagram]`
- `CaseStudySummary({ summary: Summary })`: problem, approach and result. `[case-study-summary.tsx:CaseStudySummary]`
- `CaseStudyMeta({ study: CaseStudy, project?: Project })`. `[case-study-meta.tsx:CaseStudyMeta]`
- `CaseStudyNav({ slug })`. `[case-study-nav.tsx:CaseStudyNav]`
- `StackGrid()` renders `skills`. `[stack-grid.tsx:StackGrid]`
- `skills` and `profiles`. `[data.ts:skills]` `[data.ts:profiles]`
- No file has `'use client'`; all exports are named.

## Invariants

- Diagrams are keyed by project slug, and state only what the case study says. A slug without one renders nothing, and its panel hides (`empty:hidden`). Add one when you add a case study. `[project-diagram.tsx:ProjectDiagram]`
- The diagram in `ProjectFeature` repeats the title's link for the pointer only (`tabIndex={-1}`, `aria-hidden`), so the keyboard and screen readers meet the link once. `[project-feature.tsx:ProjectFeature]`
- `ordered()` sorts `getCaseStudies()` by each study's index in `projects` (studies not found rank last), breaking ties with newest `date` first. `CaseStudyNav` returns `null` when there is no previous or next study. `[case-study-nav.tsx:ordered]` `[case-study-nav.tsx:CaseStudyNav]`
- The date shows `updated` as "Updated" when the study has it, else `date` as "Published". The Role row renders only when `project?.role` is set, the Stack row only when `study.tags.length > 0`. With a matching project the panel links to `/contact?about=<slug>`. `[case-study-meta.tsx:CaseStudyMeta]`

## Side Effects

- `CaseStudyNav` calls `getCaseStudies()` from `@/lib/projects` during render, which reads the disk. `[case-study-nav.tsx:ordered]`

## Verification

- Run: `pnpm verify`
