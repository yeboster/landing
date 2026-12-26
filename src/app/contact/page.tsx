import type { Metadata } from 'next'

import { ContactAside } from '@/components/contact/contact-aside'
import { ContactForm } from '@/components/contact/contact-form'
import { Availability } from '@/components/ui/availability'
import { PageHeader } from '@/components/ui/section'
import { pageMetadata } from '@/lib/metadata'
import { projects } from '@/lib/projects-data'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  path: '/contact',
  title: 'Contact',
  description: `Get in touch about Rails, AI and platform work. I reply within ${site.responseTime}.`,
})

/** Projects a link can name (`/contact?about=<slug>`), so the message starts with where the visitor was. */
const topics = projects.map(({ slug, title }) => ({ slug, title }))

export default function ContactPage() {
  return (
    <main className="flex-1">
      {/* The form follows the title in the reading order; on wide screens it takes the right side, next to both. */}
      <div className="container grid gap-x-14 pb-20 md:pb-28 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <PageHeader
          className="pb-10 md:pb-14 lg:col-span-5 lg:pt-24"
          title="Let's talk"
          lead={`Anti-fraud, AI and platform work on Rails. I reply within ${site.responseTime}.`}
        >
          <Availability className="mt-6" />
        </PageHeader>

        <section
          aria-labelledby="contact-form-title"
          className="-mx-5 bg-subtle px-5 py-10 sm:mx-0 sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:mt-24 lg:self-start lg:p-12"
        >
          <h2 id="contact-form-title" className="text-3xl font-semibold tracking-[-0.03em]">
            Tell me what you need
          </h2>
          <p className="mt-2 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Most useful: the outcome you want, what is blocking it, and any deadline.
          </p>
          <div className="mt-8">
            <ContactForm topics={topics} />
          </div>
        </section>

        <div className="mt-14 lg:col-span-5 lg:mt-0">
          <ContactAside />
        </div>
      </div>
    </main>
  )
}
