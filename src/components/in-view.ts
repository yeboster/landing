type Handler = (entry: IntersectionObserverEntry, viewportHeight: number) => void

const handlers = new Map<Element, Handler>()
let observer: IntersectionObserver | undefined

/**
 * Calls `handler` now and whenever `element` crosses the line 80px above the
 * bottom of the viewport. Everything above that line counts as intersecting, so
 * content jumped past (End key, anchor links) is not left waiting.
 *
 * One observer for the page: every handler gets its measurements in the same
 * callback, so none of them has to force a layout of its own. One handler per element.
 */
export function watchView(element: Element, handler: Handler) {
  observer ??= new IntersectionObserver(
    (entries) => {
      const viewportHeight = window.innerHeight
      entries.forEach((entry) => handlers.get(entry.target)?.(entry, viewportHeight))
    },
    { rootMargin: '99999px 0px -80px 0px' }
  )
  handlers.set(element, handler)
  observer.observe(element)
  return () => {
    handlers.delete(element)
    observer?.unobserve(element)
  }
}

/** Runs `callback` once, when `element` first comes into view. */
export function onceInView(element: Element, callback: () => void) {
  const stop = watchView(element, (entry) => {
    if (!entry.isIntersecting) return
    stop()
    callback()
  })
  return stop
}
