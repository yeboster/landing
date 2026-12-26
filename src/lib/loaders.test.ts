import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

let root: string

/** Writes content files into a throwaway site root, then loads fresh copies of both loaders against it. */
async function load(files: Record<string, string>, env = 'production') {
  for (const [path, body] of Object.entries(files)) writeFileSync(join(root, 'src/content', path), body)
  vi.stubEnv('NODE_ENV', env)
  vi.resetModules()
  return { ...(await import('./writing')), ...(await import('./projects')) }
}

const file = (title: string, date: string, extra = '') => `---\ntitle: ${title}\ndate: ${date}\n${extra}---\nBody of ${title}`

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'content-'))
  mkdirSync(join(root, 'src/content/writing'), { recursive: true })
  mkdirSync(join(root, 'src/content/projects'), { recursive: true })
  vi.spyOn(process, 'cwd').mockReturnValue(root)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
  rmSync(root, { recursive: true, force: true })
})

describe('content loaders', () => {
  it('lists posts newest first, without their bodies', async () => {
    const { getPosts, getPost } = await load({
      'writing/old.md': file('Old', '2025-12-31'),
      'writing/new.md': file('New', '2026-02-01', 'description: Desc\ntags: [Rails]\n'),
      'writing/_template.md': 'not even frontmatter',
      'writing/notes.txt': 'ignored',
    })
    expect(getPosts()).toEqual([
      { slug: 'new', title: 'New', description: 'Desc', date: '2026-02-01', tags: ['Rails'], draft: false, readingTime: 1 },
      { slug: 'old', title: 'Old', description: '', date: '2025-12-31', tags: [], draft: false, readingTime: 1 },
    ])
    expect(getPost('new')?.content).toBe('Body of New')
    expect(getPost('missing')).toBeUndefined()
  })

  it('publishes drafts in development only', async () => {
    const files = {
      'writing/a.md': file('A', '2026-01-01', 'draft: true\n'),
      'projects/b.md': file('B', '2026-01-01', 'draft: true\n'),
    }
    const production = await load(files)
    expect(production.getPosts()).toEqual([])
    expect(production.getPost('a')).toBeUndefined()
    expect(production.caseStudySlugs()).toEqual([])
    const development = await load(files, 'development')
    expect(development.getPosts()).toHaveLength(1)
    expect(development.caseStudySlugs()).toEqual(['b'])
  })

  it.each(['yes', 'True', '"true"', 'true # not ready'])('refuses to guess at `draft: %s`', async (draft) => {
    const { getPosts, getCaseStudies } = await load({
      'writing/a.md': file('A', '2026-01-01', `draft: ${draft}\n`),
      'projects/b.md': file('B', '2026-01-01', `draft: ${draft}\n`),
    })
    expect(() => getPosts()).toThrow(/a\.md.*draft/)
    expect(() => getCaseStudies()).toThrow(/b\.md.*draft/)
  })

  it('names the file when the title or date is unusable', async () => {
    const { getPosts, getCaseStudies } = await load({
      'writing/a.md': file('A', 'soon'),
      'projects/b.md': 'no frontmatter',
    })
    expect(() => getPosts()).toThrow(/a\.md.*date/)
    expect(() => getCaseStudies()).toThrow(/b\.md.*title/)
  })

  it('reads `updated`, and refuses one that is not a date on or after `date`', async () => {
    const post = (updated: string) => ({ 'writing/a.md': file('A', '2026-01-02', `updated: ${updated}\n`) })
    expect((await load(post('2026-03-01'))).getPosts()[0].updated).toBe('2026-03-01')
    for (const updated of ['soon', '2026-01-01', 'true']) {
      const { getPosts } = await load(post(updated))
      expect(() => getPosts()).toThrow(/a\.md.*updated/)
    }
  })

  it('reads a case study summary whole or not at all', async () => {
    const summary = 'problem: P: one\napproach: A\nresult: R\n'
    const { getCaseStudies, getCaseStudy } = await load({
      'projects/a.md': file('A', '2026-01-01', summary),
      'projects/b.md': file('B', '2026-01-01'),
    })
    expect(getCaseStudy('a')?.summary).toEqual({ problem: 'P: one', approach: 'A', result: 'R' })
    expect(getCaseStudies()[1]).not.toHaveProperty('summary')

    const partial = await load({ 'projects/b.md': file('B', '2026-01-01', 'problem: P\n') })
    expect(() => partial.getCaseStudies()).toThrow(/b\.md.*approach/)
  })

  it('treats a missing directory as an empty section', async () => {
    rmSync(join(root, 'src/content/writing'), { recursive: true })
    const { getPosts } = await load({})
    expect(getPosts()).toEqual([])
  })
})
