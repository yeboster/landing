import type { Metadata } from 'next'

import { ClosingCta } from '@/components/home/closing-cta'
import { Hero } from '@/components/home/hero'
import { Highlights } from '@/components/home/highlights'
import { NowAndOss } from '@/components/home/now-and-oss'
import { SelectedWork } from '@/components/home/selected-work'
import { TechBand } from '@/components/home/tech-band'
import { TerminalSection } from '@/components/home/terminal-section'
import { caseStudySlugs } from '@/lib/projects'
import { defaultTitle, feedAlternates, site } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: defaultTitle },
  description: `${site.pitch} ${site.role} at ${site.company} in ${site.location}.`,
  alternates: { canonical: site.siteUrl, types: feedAlternates },
}

/** Evidence comes early: the facts band and selected work sit right under the hero. */
export default function HomePage() {
  return (
    <main className="-mt-16 flex-1 overflow-hidden">
      <Hero />
      <Highlights />
      <SelectedWork caseStudies={caseStudySlugs()} />
      <TechBand />
      <NowAndOss />
      <TerminalSection />
      <ClosingCta />
    </main>
  )
}
