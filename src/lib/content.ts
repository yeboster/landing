import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { parseFrontmatter } from './frontmatter'

/**
 * Loader shared by the two Markdown collections, posts and case studies. Both
 * use the same frontmatter; whatever only one of them needs stays in its module.
 */

export type EntryMeta = {
  slug: string
  title: string
  description: string
  date: string
  /** When the text last changed in substance. Left out until it does. */
  updated?: string
  tags: string[]
  draft: boolean
}

export type Entry = EntryMeta & { content: string }

/** Drafts are readable in `next dev` and never published by a production build. */
const includeDrafts = process.env.NODE_ENV === 'development'

type Frontmatter = Record<string, unknown>

function parse(dir: string, file: string): { entry: Entry; data: Frontmatter } {
  const slug = file.replace(/\.md$/, '')
  const { data, content } = parseFrontmatter(readFileSync(join(dir, file), 'utf8'))

  if (typeof data.title !== 'string' || typeof data.date !== 'string') {
    throw new Error(`${file}: frontmatter needs a string \`title\` and \`date\``)
  }
  if (Number.isNaN(Date.parse(data.date))) {
    throw new Error(`${file}: \`date\` must be parseable, got "${data.date}"`)
  }
  // `updated` becomes the sitemap's lastmod, so a typo must not date a page before it existed.
  if (data.updated !== undefined) {
    const updated = typeof data.updated === 'string' ? Date.parse(data.updated) : NaN
    if (Number.isNaN(updated) || updated < Date.parse(data.date)) {
      throw new Error(`${file}: \`updated\` must be a date on or after \`date\`, got "${data.updated}"`)
    }
  }
  // Anything but a real boolean (`yes`, `True`) would otherwise count as "not a draft" and go live.
  if (data.draft !== undefined && typeof data.draft !== 'boolean') {
    throw new Error(`${file}: \`draft\` must be true or false, got "${data.draft}"`)
  }

  const entry: Entry = {
    slug,
    title: data.title,
    description: typeof data.description === 'string' ? data.description : '',
    date: data.date,
    ...(typeof data.updated === 'string' && { updated: data.updated }),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    content,
  }
  return { entry, data }
}

/**
 * Every entry in `dir`, in directory order. Callers build `dir` from
 * `process.cwd()` and a literal path, which is what Next's file tracing looks
 * for when it decides which files to ship with a server function.
 *
 * `extra` reads the frontmatter only that collection has. It gets the file name
 * for its error messages.
 */
export function loadEntries(dir: string): Entry[]
export function loadEntries<T extends object>(dir: string, extra: (data: Frontmatter, file: string) => T): (Entry & T)[]
export function loadEntries(dir: string, extra?: (data: Frontmatter, file: string) => object): Entry[] {
  let files: string[]
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  } catch {
    return [] // No content directory yet — an empty section, not a build failure.
  }
  return files
    .map((file) => {
      const { entry, data } = parse(dir, file)
      return { ...entry, ...extra?.(data, file) }
    })
    .filter((entry) => includeDrafts || !entry.draft)
}
