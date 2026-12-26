import type { Metadata } from 'next'

import { feedAlternates, personId, site, siteUrl } from './site'

type Page = {
  /** Site-relative, with a leading slash. */
  path: string
  title: string
  description: string
}

type Article = Page & { date: string; updated?: string; tags: string[] }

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
export function articleMetadata({ date, updated, tags, ...page }: Article): Metadata {
  const base = pageMetadata(page)
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', title: page.title, publishedTime: date, ...(updated && { modifiedTime: updated }), tags },
    twitter: { ...base.twitter, title: page.title },
  }
}

/** JSON-LD for a post or case study, ready for a `<script type="application/ld+json">`. */
export function articleJsonLd(type: 'BlogPosting' | 'Article', { path, title, description, date, updated }: Omit<Article, 'tags'>) {
  return serialize({
    '@type': type,
    headline: title,
    description,
    datePublished: date,
    ...(updated && { dateModified: updated }),
    // The route's own opengraph-image, without the cache-busting query Next adds in the meta tags.
    image: `${siteUrl}${path}/opengraph-image`,
    author: { '@type': 'Person', '@id': personId, name: site.person, url: siteUrl },
    mainEntityOfPage: `${siteUrl}${path}`,
  })
}

/**
 * JSON-LD for where a page sits, so results show "bon.so › Work › Meta Names"
 * instead of the raw path. The homepage leads and is added here.
 */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return serialize({
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '' }, ...trail].map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  })
}

/** JSON-LD for the homepage: the name search results show for the site. */
export const websiteJsonLd = () =>
  serialize({
    '@type': 'WebSite',
    name: site.person,
    alternateName: [site.name, new URL(siteUrl).host],
    url: siteUrl,
    publisher: { '@id': personId },
  })

/** `<` escaped so a title containing `</script>` can't close the tag early. */
function serialize(schema: object) {
  return JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')
}
