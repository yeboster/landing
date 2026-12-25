import type { Metadata } from 'next'

import { feedAlternates, site, siteUrl } from './site'

type Page = {
  /** Site-relative, with a leading slash. */
  path: string
  title: string
  description: string
}

type Article = Page & { date: string; tags: string[] }

/**
 * Metadata for any page but the homepage.
 *
 * Next replaces `alternates`, `openGraph` and `twitter` whole rather than
 * merging them with the layout's, so a page that leaves one out is shared as
 * the homepage and has no canonical. This restates the layout's shared values
 * around the page's own. It sets no `images`: that would switch off the
 * route's `opengraph-image.tsx`.
 */
export function pageMetadata({ path, title, description }: Page): Metadata {
  const url = `${siteUrl}${path}`
  const social = { title: `${title} | ${site.person}`, description }
  return {
    title,
    description,
    alternates: { canonical: url, types: feedAlternates },
    openGraph: { ...social, type: 'website', url, siteName: `${site.person} — ${site.name}`, locale: 'en_US' },
    twitter: { ...social, card: 'summary_large_image', creator: '@yeboster' },
  }
}

/** The same for a post or case study, whose title stands on its own when shared. */
export function articleMetadata({ date, tags, ...page }: Article): Metadata {
  const base = pageMetadata(page)
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', title: page.title, publishedTime: date, tags },
    twitter: { ...base.twitter, title: page.title },
  }
}

/** JSON-LD for a post or case study, ready for a `<script type="application/ld+json">`. */
export function articleJsonLd(type: 'BlogPosting' | 'Article', { path, title, description, date }: Omit<Article, 'tags'>) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    headline: title,
    description,
    datePublished: date,
    author: { '@type': 'Person', name: site.person, url: siteUrl },
    mainEntityOfPage: `${siteUrl}${path}`,
  }
  // `<` escaped so a title containing `</script>` can't close the tag early.
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}
