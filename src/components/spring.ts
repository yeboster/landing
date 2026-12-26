export interface SpringOptions {
  stiffness: number
  damping: number
  mass: number
  /** Distance from the target, in the values' own unit, that counts as arrived. */
  precision?: number
}

/** A tab coming back from the background must not replay the gap as one leap. */
const MAX_FRAME_S = 0.064
/** Integration step: small enough to keep every spring on the site stable. */
const STEP_S = 0.004

/**
 * A spring over `size` numbers for pointer and scroll effects. `apply` receives
 * the values once per frame and writes them to the DOM, so nothing re-renders;
 * the frame loop only runs until the values have settled.
 */
export function createSpring(size: number, { stiffness, damping, mass, precision = 0.01 }: SpringOptions, apply: (values: readonly number[]) => void) {
  const values: number[] = new Array(size).fill(0)
  const velocities: number[] = new Array(size).fill(0)
  let targets: readonly number[] = [...values]
  let frame = 0
  let last = 0

  function tick(now: number) {
    // The first frame can carry a timestamp from just before `to` was called.
    const elapsed = Math.min(Math.max(now - last, 0) / 1000, MAX_FRAME_S)
    last = now
    const steps = Math.max(1, Math.ceil(elapsed / STEP_S))
    const h = elapsed / steps
    let settled = true
    for (let i = 0; i < size; i++) {
      for (let s = 0; s < steps; s++) {
        velocities[i] += (((targets[i] - values[i]) * stiffness - velocities[i] * damping) / mass) * h
        values[i] += velocities[i] * h
      }
      if (Math.abs(targets[i] - values[i]) < precision && Math.abs(velocities[i]) < precision * 10) {
        values[i] = targets[i]
        velocities[i] = 0
      } else {
        settled = false
      }
    }
    frame = settled ? 0 : requestAnimationFrame(tick)
    apply(values)
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  return {
    /** Animate towards new targets. */
    to(...next: number[]) {
      targets = next
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    },
    /** Go there at once. */
    jump(...next: number[]) {
      stop()
      targets = next
      next.forEach((value, i) => {
        values[i] = value
        velocities[i] = 0
      })
      apply(values)
    },
    stop,
  }
}
