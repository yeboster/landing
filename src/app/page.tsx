import type { Metadata } from 'next'

import { AfterHours } from '@/components/home/after-hours'
import { ClosingCta } from '@/components/home/closing-cta'
import { Hero } from '@/components/home/hero'
import { Highlights } from '@/components/home/highlights'
import { SelectedWork } from '@/components/home/selected-work'
import { websiteJsonLd } from '@/lib/metadata'
import { caseStudySlugs } from '@/lib/projects'
import { defaultTitle, feedAlternates, site } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: defaultTitle },
  description: `${site.pitch} ${site.role} at ${site.company} in ${site.location}.`,
  alternates: { canonical: site.siteUrl, types: feedAlternates },
}

/** Evidence comes early: what I can be hired for and selected work sit right under the hero. */
export default function HomePage() {
  return (
    <main className="-mt-16 flex-1 overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJsonLd() }} />
      <Hero />
      <Highlights />
      <SelectedWork caseStudies={caseStudySlugs()} />
      <AfterHours />
      <ClosingCta />
    </main>
  )
}
