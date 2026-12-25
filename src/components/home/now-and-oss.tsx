import Link from 'next/link'
import { ArrowRight, ArrowUpRight, GitBranch, Wrench } from 'lucide-react'

import { GithubStats } from '@/components/github-stats'
import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { TiltCard } from '@/components/tilt-card'
import { Card, CardIcon } from '@/components/ui/card'
import { Section, SectionHeader } from '@/components/ui/section'
import { site } from '@/lib/site'

import { sideStack } from './data'
import { TagList } from './tag-list'

const githubHandle = site.socials.github.replace(/^https?:\/\//, '')

const footerLink =
  'inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 [&_svg]:size-3.5'

/** Two equal-height cards: what I build outside the day job, and the public record of it. */
function PanelCard({ icon, title, children, footer }: { icon: React.ReactNode; title: string; children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <RevealItem as="li" className="h-full">
      <TiltCard maxTilt={2} className="h-full">
        <Card className="group flex h-full flex-col">
          <div className="flex items-center gap-4">
            <CardIcon>{icon}</CardIcon>
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          </div>
          <div className="mt-6 grow">{children}</div>
          <div className="mt-6 border-t border-border pt-4">{footer}</div>
        </Card>
      </TiltCard>
    </RevealItem>
  )
}

export function NowAndOss() {
  return (
    <Section aria-labelledby="now-title">
      <SectionHeader
        align="left"
        eyebrow="After hours"
        titleId="now-title"
        title={
          <>
            What I build on the <em className="font-serif font-normal italic">side</em>
          </>
        }
      />

      <RevealGroup as="ul" className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        <PanelCard
          icon={<Wrench aria-hidden="true" />}
          title="Side projects"
          footer={
            <Link href="/now" className={footerLink}>
              What I&apos;m doing now
              <ArrowRight aria-hidden="true" />
            </Link>
          }
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            A <span className="font-medium text-foreground">Talos Kubernetes home cluster</span> run through GitOps,{' '}
            <span className="font-medium text-foreground">AI agents</span> that automate parts of my own workflow, and{' '}
            <span className="font-medium text-foreground">bon.so</span>, the site you are on.
          </p>
          <TagList tags={sideStack} className="mt-5" />
        </PanelCard>

        <PanelCard
          icon={<GitBranch aria-hidden="true" />}
          title="Open source, live"
          footer={
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={footerLink}>
              {githubHandle}
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          }
        >
          <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
            Public repos, followers and stars, pulled from GitHub and refreshed hourly.
          </p>
          <GithubStats />
        </PanelCard>
      </RevealGroup>
    </Section>
  )
}
