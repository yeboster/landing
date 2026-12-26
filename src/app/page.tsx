import type { Metadata } from 'next'

import { ClosingBand } from '@/components/chrome/closing-band'
import { AfterHours } from '@/components/home/after-hours'
import { Hero } from '@/components/home/hero'
import { Services } from '@/components/home/services'
import { Work } from '@/components/home/work'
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
      <Services />
      <Work caseStudies={caseStudySlugs()} />
      <AfterHours />
      <ClosingBand />
    </main>
  )
}
