/**
 * An AbortSignal that aborts after `ms`, for a fetch and the reading of its
 * body. `AbortSignal.timeout` does the same but is missing before Safari 16.
 */
export function timeoutSignal(ms: number): AbortSignal {
  const controller = new AbortController()
  setTimeout(() => controller.abort(), ms)
  return controller.signal
}
