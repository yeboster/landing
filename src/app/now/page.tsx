import type { Metadata } from 'next'

import { FocusGrid } from '@/components/now/focus-grid'
import { NowHero } from '@/components/now/now-hero'
import { ContactCta } from '@/components/portfolio/contact-cta'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  path: '/now',
  title: 'Now',
  description: `What ${site.person} is working on right now — ${site.company}, side projects, and the current stack.`,
})

export default function NowPage() {
  return (
    <main className="-mt-16 flex-1 overflow-x-clip">
      <NowHero />
      <FocusGrid />
      <ContactCta title="Want to work together?" />
    </main>
  )
}
