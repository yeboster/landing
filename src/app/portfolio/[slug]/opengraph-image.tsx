import { ogImage, size, contentType } from '@/lib/og'
import { getCaseStudies, getCaseStudy } from '@/lib/projects'

export { size, contentType }
export const alt = 'Case study — bon.so'

/**
 * Files in `public/images`, by slug. Read from disk, because the imports in
 * `projects-data.ts` only give a browser URL. A study without one has no tile.
 */
const pictures: Record<string, { file: string; type: 'image/png' | 'image/jpeg' }> = {
  'meta-names': { file: 'meta-names.png', type: 'image/png' },
  // A JPEG despite its name.
  'gitops-k8s-cluster': { file: 'kubernetes.png', type: 'image/jpeg' },
}

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  return ogImage({
    title: study?.title ?? 'Case study',
    subtitle: study?.description || undefined,
    eyebrow: study && 'Case study',
    picture: pictures[slug],
  })
}
