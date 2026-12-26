'use client'

import { Printer } from 'lucide-react'

/**
 * The About page prints as a CV; this opens the browser's print dialog. The
 * button classes come from the server, which keeps their merging code out of the page's JavaScript.
 */
export function PrintButton({ className }: { className: string }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      <Printer aria-hidden />
      Save résumé as PDF
    </button>
  )
}
