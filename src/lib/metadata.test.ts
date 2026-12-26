import type { Metadata } from 'next'
import { describe, expect, it } from 'vitest'

import { metadata as about } from '@/app/about/page'
import { metadata as contact } from '@/app/contact/page'
import { metadata as now } from '@/app/now/page'
import { metadata as home } from '@/app/page'
import * as caseStudy from '@/app/portfolio/[slug]/page'
import { metadata as portfolio } from '@/app/portfolio/page'
import { metadata as writing } from '@/app/writing/page'

import { articleJsonLd, articleMetadata, breadcrumbJsonLd } from './metadata'
import { getCaseStudies } from './projects'
import { feedAlternates } from './site'
import { getPosts } from './writing'

// Next replaces `alternates`, `openGraph` and `twitter` whole instead of merging
// them with the layout's, so a page that forgets one inherits the homepage's.
describe('page metadata', () => {
  const pages: [string, Metadata][] = [
    ['/about', about],
    ['/contact', contact],
    ['/now', now],
    ['/portfolio', portfolio],
    ['/writing', writing],
  ]

  const expectOwn = (path: string, metadata: Metadata) => {
    const url = `https://bon.so${path}`
    expect(metadata.alternates).toEqual({ canonical: url, types: feedAlternates })
    expect(metadata.openGraph).toMatchObject({ url, description: metadata.description, locale: 'en_US' })
    expect(metadata.openGraph?.siteName).toBeTruthy()
    expect(metadata.openGraph?.title).toContain(metadata.title)
    expect(metadata.twitter).toMatchObject({
      card: 'summary_large_image',
      title: metadata.openGraph?.title,
      description: metadata.description,
    })
    // An `images` key, even undefined, would switch off the opengraph-image file.
    expect(metadata.openGraph).not.toHaveProperty('images')
    expect(metadata.twitter).not.toHaveProperty('images')
  }

  it.each(pages)('%s describes itself, not the homepage', (path, metadata) => expectOwn(path, metadata))

  it('keeps the writing index out of search while it is empty', () => {
    expect(writing.robots).toEqual(getPosts().length ? undefined : { index: false, follow: true })
  })

  it('states a modified time only when there is one', () => {
    const page = { path: '/writing/a', title: 'A', description: 'D', date: '2026-09-05', tags: [] }
    expect(articleMetadata(page).openGraph).not.toHaveProperty('modifiedTime')
    expect(articleMetadata({ ...page, updated: '2026-10-24' }).openGraph).toMatchObject({ modifiedTime: '2026-10-24' })
  })

  it('the homepage is its own canonical', () => {
    expect(home.alternates).toEqual({ canonical: 'https://bon.so', types: feedAlternates })
  })

  it('case studies describe themselves as articles', async () => {
    for (const { slug, date } of getCaseStudies()) {
      const metadata = await caseStudy.generateMetadata({ params: Promise.resolve({ slug }) })
      expectOwn(`/portfolio/${slug}`, metadata)
      expect(metadata.openGraph).toMatchObject({ type: 'article', publishedTime: date })
    }
  })
})

describe('articleJsonLd', () => {
  it('cannot close its script tag and still parses to the original text', () => {
    const title = 'Escaping </script><script>alert(1)</script>'
    const json = articleJsonLd('BlogPosting', { path: '/writing/a', title, description: 'D', date: '2026-09-05' })
    expect(json).not.toContain('<')
    expect(JSON.parse(json)).toMatchObject({
      '@type': 'BlogPosting',
      headline: title,
      datePublished: '2026-09-05',
      image: 'https://bon.so/writing/a/opengraph-image',
      mainEntityOfPage: 'https://bon.so/writing/a',
    })
    expect(JSON.parse(json)).not.toHaveProperty('dateModified')
  })
})

describe('breadcrumbJsonLd', () => {
  it('numbers the trail from the homepage and escapes it', () => {
    const json = breadcrumbJsonLd([
      { name: 'Work', path: '/portfolio' },
      { name: '</script>', path: '/portfolio/a' },
    ])
    expect(json).not.toContain('<')
    expect(JSON.parse(json).itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://bon.so' },
      { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://bon.so/portfolio' },
      { '@type': 'ListItem', position: 3, name: '</script>', item: 'https://bon.so/portfolio/a' },
    ])
  })
})
