/**
 * Runs `callback` once, when `element` first crosses the line 80px above the
 * bottom of the viewport. Everything above that line counts as in view, so
 * content jumped past (End key, anchor links) is not left waiting. Returns a
 * function that stops watching.
 */
export function onceInView(element: Element, callback: () => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      callback()
    },
    { rootMargin: '99999px 0px -80px 0px' }
  )
  observer.observe(element)
  return () => observer.disconnect()
}
