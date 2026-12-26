import { ArrowLink } from '@/components/ui/arrow-link'
import { Section } from '@/components/ui/section'
import { site } from '@/lib/site'

import { proof } from './data'

/** What I can be hired for and why to believe it, directly under the hero. */
export function Services() {
  return (
    <Section aria-labelledby="services-title">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="services-title" className="text-4xl font-semibold tracking-[-0.035em] md:text-5xl">
            What I can help with
          </h2>
          <ArrowLink href={site.resumePath} className="mt-5 text-brand-ink">
            Résumé
          </ArrowLink>
        </div>
        <dl className="divide-y divide-border border-y border-border lg:col-span-8">
          {site.engagements.map((engagement) => (
            <div key={engagement} className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-2 md:py-8">
              <dt className="text-balance text-2xl font-semibold leading-tight tracking-[-0.02em]">{engagement}</dt>
              <dd className="text-lg leading-relaxed text-muted-foreground">{proof[engagement]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
