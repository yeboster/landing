import { getPosts } from '@/lib/writing'
import { site, siteUrl } from '@/lib/site'

/**
 * RSS 2.0 feed for the writing section, rebuilt whenever a post ships. Route
 * handlers are dynamic by default, which would re-read every post on every
 * request, so this one is pinned to build time.
 */
export const dynamic = 'force-static'

/** Escapes markup, and drops the control characters XML 1.0 forbids even when escaped. */
function escapeXml(value: string) {
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/[<>&'"]/g, (char) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char]!,
  )
}

export function GET() {
  const posts = getPosts().filter((post) => !post.draft)

  const items = posts
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}/writing/${post.slug}</link>
      <guid isPermaLink="true">${siteUrl}/writing/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>${post.tags
        .map((tag) => `\n      <category>${escapeXml(tag)}</category>`)
        .join('')}
    </item>`,
    )
    .join('')
  // Posts come newest first. With none there is no date to state, and the element is optional.
  const updated = posts[0] ? `\n    <lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>` : ''

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.person)} — Writing</title>
    <link>${siteUrl}/writing</link>
    <description>Notes on Rails, Rust, Kubernetes, and the AI plumbing in between.</description>
    <language>en</language>${updated}
    <atom:link href="${siteUrl}/writing/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>
`

  return new Response(feed, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
