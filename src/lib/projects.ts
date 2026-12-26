import { join } from 'node:path'

import { loadEntries, type Entry, type EntryMeta } from './content'

/**
 * Case studies for portfolio projects.
 *
 * These are optional by design. A project on /portfolio links straight out to
 * its live site or repo, exactly as before; it gains a detail page only once a
 * matching Markdown file appears here, named for the project's slug. That
 * keeps the section free of thin one-paragraph pages — a case study exists
 * when there is something to say.
 */

const PROJECTS_DIR = join(process.cwd(), 'src/content/projects')

/** The case study in three sentences, for a reader who will not read the rest. */
export type Summary = { problem: string; approach: string; result: string }

export type CaseStudyMeta = EntryMeta & { summary?: Summary }
export type CaseStudy = Entry & { summary?: Summary }

/** All three parts or none: a summary with a hole in it reads as a mistake. */
function readSummary(data: Record<string, unknown>, file: string): { summary?: Summary } {
  const { problem, approach, result } = data
  const parts = [problem, approach, result]
  if (parts.every((part) => part === undefined)) return {}
  if (!parts.every((part) => typeof part === 'string' && part)) {
    throw new Error(`${file}: \`problem\`, \`approach\` and \`result\` go together, each one as text`)
  }
  return { summary: { problem, approach, result } as Summary }
}

const load = (): CaseStudy[] => loadEntries(PROJECTS_DIR, readSummary)

export function getCaseStudies(): CaseStudyMeta[] {
  return load().map(({ content: _content, ...meta }) => meta)
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return load().find((study) => study.slug === slug)
}

/** Slugs with a published case study, for the portfolio cards to light up. */
export function caseStudySlugs(): string[] {
  return load().map((study) => study.slug)
}
