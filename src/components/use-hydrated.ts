import { useSyncExternalStore } from 'react'

const never = () => () => {}

/**
 * `false` for the server render and the hydration that matches it, `true` once
 * React is running, including on the first render of anything mounted later.
 */
export function useHydrated() {
  return useSyncExternalStore(
    never,
    () => true,
    () => false
  )
}
