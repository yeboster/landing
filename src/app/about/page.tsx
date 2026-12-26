import type { Metadata } from 'next'

import { AboutHero } from '@/components/about/about-hero'
import { CareerSection } from '@/components/about/career-section'
import { PrinciplesSection } from '@/components/about/principles-section'
import { PrintResume } from '@/components/about/print-resume'
import { SkillsSection } from '@/components/about/skills-section'
import { ClosingBand } from '@/components/chrome/closing-band'
import { pageMetadata } from '@/lib/metadata'
import { caseStudySlugs } from '@/lib/projects'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: 'About',
  description: `${site.person} — ${site.role} at ${site.company}, Paris. Career history, technical background, and how I work.`,
})

/**
 * Also the printable CV (`site.resumePath`): on paper `PrintResume` replaces
 * everything the screen shows.
 */
export default function AboutPage() {
  return (
    <main className="flex-1">
      <PrintResume />
      <div data-print="hide">
        <AboutHero />
        <CareerSection caseStudies={caseStudySlugs()} />
        <SkillsSection />
        <PrinciplesSection />
        <ClosingBand title="Want to build something together?" />
      </div>
    </main>
  )
}
