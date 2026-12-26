'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

import { copyText } from '@/components/copy-text'
import { buttonClasses } from '@/components/ui/button'
import { site } from '@/lib/site'

/** The address as a mailto link, plus a one-click copy for people without a mail client set up. */
export function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timeout.current), [])

  async function copy() {
    if (!(await copyText(site.email))) {
      // No clipboard access (missing API, denied permission): fall back to the mail client.
      window.location.href = `mailto:${site.email}`
      return
    }
    setCopied(true)
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-2">
      <a
        href={`mailto:${site.email}`}
        className="min-w-0 rounded-sm py-1.5 text-lg underline decoration-tint-strong underline-offset-[6px] transition-colors hover:decoration-current"
      >
        {site.email}
      </a>
      <button type="button" onClick={copy} className={buttonClasses({ variant: 'ghost', size: 'sm', className: 'shrink-0 px-3' })}>
        {copied ? <Check aria-hidden className="text-emerald-600 dark:text-emerald-400" /> : <Copy aria-hidden />}
        <span>
          {copied ? 'Copied' : 'Copy'}
          <span className="sr-only"> email address</span>
        </span>
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to the clipboard' : ''}
      </span>
    </div>
  )
}
