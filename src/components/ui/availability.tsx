import { clsx } from 'clsx'

import { site } from '@/lib/site'

/** "Open to …", with a green dot. The wording lives in `site.availability` so it is stated once. */
export function Availability({ className }: { className?: string }) {
  return (
    <p className={clsx('flex items-center gap-2.5 font-medium', className)}>
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-emerald-400" />
      {site.availability.label}
    </p>
  )
}
