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

export type CaseStudyMeta = EntryMeta
export type CaseStudy = Entry

export function getCaseStudies(): CaseStudyMeta[] {
  return loadEntries(PROJECTS_DIR).map(({ content: _content, ...meta }) => meta)
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return loadEntries(PROJECTS_DIR).find((study) => study.slug === slug)
}

/** Slugs with a published case study, for the portfolio cards to light up. */
export function caseStudySlugs(): string[] {
  return loadEntries(PROJECTS_DIR).map((study) => study.slug)
}
