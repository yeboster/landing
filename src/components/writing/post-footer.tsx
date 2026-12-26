import { BackLink } from './post-header'

/** Ways on from the end of a post. The closing band under it carries the invitation to get in touch. */
export function PostFooter() {
  return (
    <footer className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-8">
      <BackLink href="/writing">All writing</BackLink>
      <a href="/writing/rss.xml" className="rounded-sm py-1 font-medium underline decoration-tint-strong underline-offset-[6px] hover:decoration-current">
        Follow via RSS
      </a>
    </footer>
  )
}
