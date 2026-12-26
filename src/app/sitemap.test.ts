import { beforeEach, describe, expect, it, vi } from 'vitest'

const content = vi.hoisted(() => ({ posts: [] as object[] }))
vi.mock('@/lib/writing', () => ({ getPosts: () => content.posts }))
vi.mock('@/lib/projects', () => ({
  getCaseStudies: () => [
    { slug: 'study', date: '2026-09-07', draft: false },
    { slug: 'revised', date: '2026-09-08', updated: '2026-10-24', draft: false },
  ],
}))

import sitemap from './sitemap'

describe('sitemap', () => {
  const urls = () => sitemap().map((entry) => entry.url)
  const draft = { slug: 'draft', date: '2026-09-06', draft: true }

  beforeEach(() => {
    content.posts = [{ slug: 'post', date: '2026-09-05', draft: false }, draft]
  })

  it('lists every page, post and case study, but no drafts', () => {
    expect(urls()).toEqual([
      'https://bon.so',
      'https://bon.so/about',
      'https://bon.so/portfolio',
      'https://bon.so/now',
      'https://bon.so/writing',
      'https://bon.so/contact',
      'https://bon.so/writing/post',
      'https://bon.so/portfolio/study',
      'https://bon.so/portfolio/revised',
    ])
  })

  it('leaves out the writing index while nothing is published', () => {
    content.posts = [draft]
    expect(urls()).not.toContain('https://bon.so/writing')
  })

  it('dates only the entries whose date is known, by their last real change', () => {
    const dated = sitemap().filter((entry) => entry.lastModified)
    expect(dated.map((entry) => [entry.url, entry.lastModified])).toEqual([
      ['https://bon.so/writing/post', new Date('2026-09-05')],
      ['https://bon.so/portfolio/study', new Date('2026-09-07')],
      ['https://bon.so/portfolio/revised', new Date('2026-10-24')],
    ])
  })
})
