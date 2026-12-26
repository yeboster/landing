import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { GithubStats } from '@/components/github-stats'
import { Reveal } from '@/components/motion/reveal'
import { TerminalCard } from '@/components/terminal-card'
import { Section, SectionHeader } from '@/components/ui/section'
import { site } from '@/lib/site'

const githubHandle = site.socials.github.replace(/^https?:\/\//, '')

const linkClass =
  'inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 [&_svg]:size-3.5'

/**
 * Side work with its public record, next to the terminal. Phones skip the
 * terminal: without a keyboard it is a screenful of scrolling before the
 * contact details, and its answers are all elsewhere on the page.
 */
export function AfterHours() {
  return (
    <Section tone="subtle" aria-labelledby="after-hours-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader
            align="left"
            eyebrow="After hours"
            titleId="after-hours-title"
            title={
              <>
                What I build on the <em className="font-serif font-normal italic">side</em>
              </>
            }
            description="AI agents that automate parts of my own workflow, this site, and open source. The counts below come straight from GitHub."
            className="mb-8 md:mb-8"
          />
          <Reveal>
            <GithubStats />
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {githubHandle}
                <ArrowUpRight aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link href="/now" className={linkClass}>
                What I&apos;m doing now
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="hidden md:block">
          <TerminalCard />
        </div>
      </div>
    </Section>
  )
}
