import { ArrowRight } from 'lucide-react'

import { ArrowLink } from '@/components/ui/arrow-link'
import { Availability } from '@/components/ui/availability'
import { buttonClasses, ButtonLink } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/section'
import { site } from '@/lib/site'

import { PrintButton } from './print-button'

export function AboutHero() {
  return (
    <div className="container">
      <PageHeader
        className="[&>h1]:max-w-[17ch]"
        title={
          <>
            Rails developer building <span className="whitespace-nowrap">anti-fraud</span> and AI systems
          </>
        }
        lead={`I'm ${site.person}, a ${site.role.toLowerCase()} at ${site.company} in ${site.location}. I designed TrustAI, the LLM framework behind our AI features. My first Rails job was in 2018.`}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink href="/contact" variant="primary" size="lg">
            Get in touch
            <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
          </ButtonLink>
          <PrintButton className={buttonClasses({ variant: 'secondary', size: 'lg' })} />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2">
          <Availability />
          <ArrowLink href={site.socials.linkedin}>LinkedIn</ArrowLink>
        </div>
      </PageHeader>
    </div>
  )
}
