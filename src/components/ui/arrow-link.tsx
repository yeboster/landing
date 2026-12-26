import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { clsx } from 'clsx'

type ArrowLinkProps = {
  href: string
  children: React.ReactNode
  /** Read out after the text when several links on a page say the same thing. */
  about?: string
  className?: string
}

/** An underlined text link with an arrow: right for this site, up and out for others. */
export function ArrowLink({ href, children, about, className }: ArrowLinkProps) {
  const external = href.startsWith('http')
  const Arrow = external ? ArrowUpRight : ArrowRight
  const classes = clsx(
    'group/link inline-flex items-center gap-1.5 rounded-sm py-1 font-medium underline decoration-tint-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-current',
    className
  )
  const content = (
    <>
      <span>
        {children}
        {about && <span className="sr-only"> {about}</span>}
      </span>
      <Arrow
        aria-hidden="true"
        className={clsx(
          'size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover/link:translate-x-0.5',
          external && 'group-hover/link:-translate-y-0.5'
        )}
      />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
