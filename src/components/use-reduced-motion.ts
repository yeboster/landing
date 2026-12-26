'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(listener: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

/**
 * Whether the visitor asked for reduced motion. Hydrates as `false`, like the
 * server render, and corrects itself right after: answering `true` straight away
 * would fail hydration wherever the markup differs (ScrollProgress renders
 * nothing), and React would then rebuild the document and drop the `dark` class
 * from <html>. Follows later changes to the setting.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  )
}
