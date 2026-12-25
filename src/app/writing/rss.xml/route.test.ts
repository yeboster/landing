import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PostMeta } from '@/lib/post'

const posts = vi.hoisted(() => ({ list: [] as PostMeta[] }))
vi.mock('@/lib/writing', () => ({ getPosts: () => posts.list }))

import * as route from './route'

const post = (over: Partial<PostMeta>): PostMeta => ({
  slug: 'a',
  title: 'A',
  description: 'About A',
  date: '2026-09-05',
  tags: [],
  draft: false,
  readingTime: 1,
  ...over,
})

const feed = () => route.GET().text()
const all = (xml: string, tag: string) => [...xml.matchAll(new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`, 'g'))].map((m) => m[1])

beforeEach(() => {
  posts.list = []
})

describe('RSS feed', () => {
  it('is generated at build time', () => {
    expect(route).toHaveProperty('dynamic', 'force-static')
  })

  it('is a complete channel with no posts, and claims no build date', async () => {
    const xml = await feed()
    expect(route.GET().headers.get('content-type')).toBe('application/rss+xml; charset=utf-8')
    expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/)
    expect(all(xml, 'title')).toHaveLength(1)
    expect(all(xml, 'link')).toEqual(['https://bon.so/writing'])
    expect(all(xml, 'description')).toHaveLength(1)
    expect(xml).not.toContain('<item>')
    expect(xml).not.toContain('lastBuildDate')
  })

  it('describes each post and dates the channel by the newest', async () => {
    posts.list = [post({ slug: 'new', date: '2026-09-05', tags: ['Rails', 'AI'] }), post({ slug: 'old', date: '1970-01-01' })]
    const xml = await feed()
    expect(all(xml, 'guid')).toEqual(['https://bon.so/writing/new', 'https://bon.so/writing/old'])
    expect(all(xml, 'pubDate')).toEqual(['Sat, 05 Sep 2026 00:00:00 GMT', 'Thu, 01 Jan 1970 00:00:00 GMT'])
    expect(all(xml, 'lastBuildDate')).toEqual(['Sat, 05 Sep 2026 00:00:00 GMT'])
    expect(all(xml, 'category')).toEqual(['Rails', 'AI'])
  })

  it('escapes markup and drops characters XML forbids', async () => {
    posts.list = [post({ title: `<T> & "q" 'a'\u0008`, description: 'a < b\u0000 é 🚀', tags: ['R&D'] })]
    const xml = await feed()
    expect(all(xml, 'title')[1]).toBe('&lt;T&gt; &amp; &quot;q&quot; &apos;a&apos;')
    expect(all(xml, 'description')[1]).toBe('a &lt; b é 🚀')
    expect(all(xml, 'category')).toEqual(['R&amp;D'])
  })

  it('leaves drafts out', async () => {
    posts.list = [post({ draft: true })]
    expect(await feed()).not.toContain('<item>')
  })
})
