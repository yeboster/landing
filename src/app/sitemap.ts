import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'
import { getCaseStudies } from '@/lib/projects'
import { getPosts } from '@/lib/writing'

/**
 * `lastModified` appears only where a real date exists. The static pages have
 * none, and stamping them with the build time would claim that every deploy
 * changed every page, which teaches crawlers to ignore the field.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ['', '/about', '/portfolio', '/now', '/writing', '/contact'].map(
    (path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: 'monthly',
      priority: path === '' ? 1 : 0.8,
    }),
  )

  const posts: MetadataRoute.Sitemap = getPosts()
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${siteUrl}/writing/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'yearly',
      priority: 0.7,
    }))

  const caseStudies: MetadataRoute.Sitemap = getCaseStudies()
    .filter((study) => !study.draft)
    .map((study) => ({
      url: `${siteUrl}/portfolio/${study.slug}`,
      lastModified: new Date(study.date),
      changeFrequency: 'yearly',
      priority: 0.7,
    }))

  return [...pages, ...posts, ...caseStudies]
}
