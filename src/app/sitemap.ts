import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'
import { getCaseStudies } from '@/lib/projects'
import { getPosts } from '@/lib/writing'

/**
 * `lastModified` appears only where a real date exists: the `updated` or `date`
 * a post or case study states. The static pages have none, and stamping them
 * with the build time would claim that every deploy changed every page, which
 * teaches crawlers to ignore the field.
 *
 * `/writing` is listed once it has a post. Until then the page is `noindex`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPosts().filter((post) => !post.draft)

  const pages: MetadataRoute.Sitemap = ['', '/about', '/portfolio', '/now', ...(published.length ? ['/writing'] : []), '/contact'].map(
    (path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: 'monthly',
      priority: path === '' ? 1 : 0.8,
    }),
  )

  const posts: MetadataRoute.Sitemap = published.map((post) => ({
    url: `${siteUrl}/writing/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'yearly',
    priority: 0.7,
  }))

  const caseStudies: MetadataRoute.Sitemap = getCaseStudies()
    .filter((study) => !study.draft)
    .map((study) => ({
      url: `${siteUrl}/portfolio/${study.slug}`,
      lastModified: new Date(study.updated ?? study.date),
      changeFrequency: 'yearly',
      priority: 0.7,
    }))

  return [...pages, ...posts, ...caseStudies]
}
