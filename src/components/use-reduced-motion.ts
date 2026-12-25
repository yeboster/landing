'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(listener: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

/**
 * Whether the visitor asked for reduced motion. Use this, not Motion's hook of
 * the same name: that one already returns `true` on the hydration render, so any
 * component that renders different markup for it (the layout's ScrollProgress
 * does) fails hydration, and React then rebuilds the document and drops the
 * `dark` class from <html>. This one hydrates as `false`, corrects itself right
 * after, and follows later changes to the setting.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  )
}
