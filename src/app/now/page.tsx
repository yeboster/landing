import type { Metadata } from 'next'

import { FocusList } from '@/components/now/focus-list'
import { NowHero } from '@/components/now/now-hero'
import { ClosingBand } from '@/components/chrome/closing-band'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  path: '/now',
  title: 'Now',
  description: `What ${site.person} is working on right now — ${site.company}, side projects, and the current stack.`,
})

export default function NowPage() {
  return (
    <main className="flex-1">
      <NowHero />
      <FocusList />
      <ClosingBand title="Want to work together?" />
    </main>
  )
}
