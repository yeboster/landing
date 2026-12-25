import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/writing', () => ({
  getPosts: () => [
    { slug: 'post', date: '2026-09-05', draft: false },
    { slug: 'draft', date: '2026-09-06', draft: true },
  ],
}))
vi.mock('@/lib/projects', () => ({ getCaseStudies: () => [{ slug: 'study', date: '2026-09-07', draft: false }] }))

import sitemap from './sitemap'

describe('sitemap', () => {
  const entries = new Map(sitemap().map((entry) => [entry.url, entry]))

  it('lists every page, post and case study, but no drafts', () => {
    expect([...entries.keys()]).toEqual([
      'https://bon.so',
      'https://bon.so/about',
      'https://bon.so/portfolio',
      'https://bon.so/now',
      'https://bon.so/writing',
      'https://bon.so/contact',
      'https://bon.so/writing/post',
      'https://bon.so/portfolio/study',
    ])
  })

  it('dates only the entries whose date is known', () => {
    const dated = [...entries.values()].filter((entry) => entry.lastModified)
    expect(dated.map((entry) => [entry.url, entry.lastModified])).toEqual([
      ['https://bon.so/writing/post', new Date('2026-09-05')],
      ['https://bon.so/portfolio/study', new Date('2026-09-07')],
    ])
  })
})
