import { GithubStats } from '@/components/github-stats'
import { TerminalCard } from '@/components/terminal-card'
import { ArrowLink } from '@/components/ui/arrow-link'
import { Section } from '@/components/ui/section'
import { site } from '@/lib/site'

/**
 * Side work with its public record, next to the terminal. Phones skip the
 * terminal: without a keyboard it is a screenful of scrolling before the
 * contact details, and its answers are all elsewhere on the page.
 */
export function AfterHours() {
  return (
    <Section tone="subtle" aria-labelledby="after-hours-title">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="after-hours-title" className="text-4xl font-semibold tracking-[-0.035em] md:text-5xl">
            After hours
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            I build AI agents that automate parts of my own workflow, this site, and open source.
          </p>
          <div className="mt-8">
            <GithubStats />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
            <ArrowLink href={site.socials.github}>GitHub profile</ArrowLink>
            <ArrowLink href="/now">What I&apos;m doing now</ArrowLink>
          </div>
        </div>
        <div className="hidden md:block lg:col-span-7">
          <TerminalCard />
        </div>
      </div>
    </Section>
  )
}
