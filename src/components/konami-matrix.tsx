'use client'

import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'

import { useReducedMotion } from '@/components/use-reduced-motion'

const KONAMI_SEQUENCE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']

/**
 * Konami code (↑↑↓↓←→←→ba) → full-screen matrix rain in the brand color,
 * dismissible via click or Escape, auto-dismissed after 12s. No listener is
 * attached under prefers-reduced-motion. The rain canvas is a separate chunk,
 * fetched only once the code is entered; if that fails, nothing happens.
 */
export function KonamiMatrix() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(false)
  const [MatrixRain, setMatrixRain] = useState<ComponentType<{ onDismiss: () => void }> | null>(null)
  const bufferRef = useRef<string[]>([])
  const dismiss = useCallback(() => setActive(false), [])

  useEffect(() => {
    if (reduce) return
    function onKeyDown(e: KeyboardEvent) {
      // Don't listen in on typing (contact form, palette search, terminal).
      const target = e.target as HTMLElement | null
      if (target?.isContentEditable || target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return
      const buffer = bufferRef.current
      buffer.push(e.key.toLowerCase())
      if (buffer.length > KONAMI_SEQUENCE.length) buffer.shift()
      if (buffer.length === KONAMI_SEQUENCE.length && buffer.every((k, i) => k === KONAMI_SEQUENCE[i])) {
        bufferRef.current = []
        import('./matrix-rain')
          .then((m) => {
            setMatrixRain(() => m.MatrixRain)
            setActive(true)
          })
          .catch(() => {})
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [reduce])

  if (reduce || !active || !MatrixRain) return null

  return <MatrixRain onDismiss={dismiss} />
}
