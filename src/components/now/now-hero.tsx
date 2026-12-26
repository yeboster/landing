import { PageHeader } from '@/components/ui/section'
import { updated } from '@/content/now'

import { ParisNow } from './paris-now'

export function NowHero() {
  return (
    <div className="container">
      <PageHeader
        title="What I'm focused on now"
        lead={
          <>
            A snapshot of my work, side projects and current stack, in the spirit of{' '}
            <a
              href="https://nownownow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-tint-strong underline-offset-[6px] transition-colors hover:decoration-current"
            >
              nownownow.com
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </>
        }
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-lg">
          <ParisNow />
          <p className="text-muted-foreground">Updated {updated}</p>
        </div>
      </PageHeader>
    </div>
  )
}
