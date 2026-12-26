import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { site } from '@/lib/site'

import { proof } from './data'

/** What I can be hired for and why to believe it, directly under the hero. */
export function Highlights() {
  return (
    <section aria-label="What I can help with" className="w-full border-y border-border bg-card/50">
      <div className="container py-8 md:py-12">
        <RevealGroup as="dl" immediate delay={0.3} className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-3">
          {site.engagements.map((engagement) => (
            <RevealItem key={engagement} className="border-l-2 border-brand/40 pl-4">
              <dt className="font-semibold tracking-tight">{engagement}</dt>
              <dd className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">{proof[engagement]}</dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
