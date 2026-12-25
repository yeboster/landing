import { join } from 'node:path'

import { loadEntries } from './content'
import { readingTime, type Post, type PostMeta } from './post'

/**
 * File-backed writing index. Posts are Markdown files in `src/content/writing`,
 * read at build time — no database, no CMS, and the whole section is a
 * `git push` away from updated.
 */

const POSTS_DIR = join(process.cwd(), 'src/content/writing')

export type { Post, PostMeta }

function allPosts(): Post[] {
  return loadEntries(POSTS_DIR)
    .map((entry) => ({ ...entry, readingTime: readingTime(entry.content) }))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}

export function getPosts(): PostMeta[] {
  // Strip the body: this list is serialized into the ⌘K palette on every page.
  return allPosts().map(({ content: _content, ...meta }) => meta)
}

export function getPost(slug: string): Post | undefined {
  return allPosts().find((post) => post.slug === slug)
}
