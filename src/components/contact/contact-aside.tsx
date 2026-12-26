import { ArrowLink } from '@/components/ui/arrow-link'
import { site } from '@/lib/site'

import { CopyEmail } from './copy-email'

/** Everything that isn't the form: what's a fit and the other ways in. */
export function ContactAside() {
  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="contact-fit">
        <h2 id="contact-fit" className="text-xl font-semibold tracking-tight">
          Good fit
        </h2>
        <ul className="mt-3 space-y-1.5 text-lg text-muted-foreground">
          {site.engagements.map((engagement) => (
            <li key={engagement}>{engagement}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact-call">
        <h2 id="contact-call" className="text-xl font-semibold tracking-tight">
          Prefer to talk?
        </h2>
        <p className="mt-3 max-w-sm text-lg leading-relaxed text-muted-foreground">Skip the form and book a 20-minute call. No preparation needed.</p>
        <ArrowLink href={site.booking} className="mt-2 text-brand-ink">
          Book a call
        </ArrowLink>
      </section>

      <section aria-labelledby="contact-email">
        <h2 id="contact-email" className="text-xl font-semibold tracking-tight">
          Email
        </h2>
        <CopyEmail />
        <div className="mt-2 flex gap-x-7">
          <ArrowLink href={site.socials.linkedin}>LinkedIn</ArrowLink>
          <ArrowLink href={site.socials.twitter}>Twitter</ArrowLink>
        </div>
      </section>
    </div>
  )
}
