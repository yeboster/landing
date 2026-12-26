import { ArrowRight, CalendarDays } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button'
import { site } from '@/lib/site'

/**
 * The invitation that ends every page but /contact. It shares its plum ground
 * with the footer, so the two read as one closing block. `about` is the slug of
 * the project just read, which the contact form uses to start the message.
 */
export function ClosingBand({ title = 'Have a hard problem worth solving?', about }: { title?: string; about?: string }) {
  return (
    <section aria-labelledby="closing-title" className="poster" data-print="hide">
      <div className="container pb-16 pt-20 md:pb-24 md:pt-32">
        <h2 id="closing-title" className="max-w-[16ch] text-[clamp(2.5rem,7.5vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          {title}
        </h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed md:text-xl">
          I take on freelance projects and collaborations. Tell me the outcome you need and I&apos;ll reply within {site.responseTime}.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={about ? `/contact?about=${about}` : '/contact'} variant="light" size="lg">
            Get in touch
            <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink href={site.booking} variant="outline" size="lg">
            <CalendarDays aria-hidden="true" />
            Book a call
          </ButtonLink>
        </div>
      </div>
      <div className="container">
        <div className="border-t border-white/25" />
      </div>
    </section>
  )
}
