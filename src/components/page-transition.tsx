'use client'

import { useState } from 'react'

import { useHydrated } from '@/components/use-hydrated'

/**
 * Short fade-and-rise on every route change (mounted by app/template.tsx).
 *
 * Not on the first load: there the fade would hold back a page that has
 * already been painted.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated()
  // As it was on mount: a page mounted by client navigation is already hydrated.
  const [clientNavigation] = useState(hydrated)
  return <div className={clientNavigation ? 'page-enter' : undefined}>{children}</div>
}
