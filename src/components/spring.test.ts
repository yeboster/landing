import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import { createSpring } from './spring'

let frames: FrameRequestCallback[] = []
let now = 0

/** Runs animation frames at 60 fps until the spring stops asking for more. */
function play(max = 600) {
  let count = 0
  while (frames.length && count < max) {
    now += 1000 / 60
    const due = frames
    frames = []
    due.forEach((callback) => callback(now))
    count++
  }
  return count
}

beforeEach(() => {
  frames = []
  now = 0
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => frames.push(callback))
  vi.stubGlobal('cancelAnimationFrame', () => {
    frames = []
  })
  vi.stubGlobal('performance', { now: () => now })
})
afterEach(() => vi.unstubAllGlobals())

const options = { stiffness: 250, damping: 22, mass: 0.6 }

test('settles exactly on its targets, then stops the frame loop', () => {
  let seen: number[] = []
  const spring = createSpring(2, options, (values) => (seen = [...values]))
  spring.to(100, -40)
  expect(play()).toBeLessThan(120)
  expect(seen).toEqual([100, -40])
  expect(frames).toHaveLength(0)
})

test('a new target mid-flight redirects the running loop', () => {
  let seen = NaN
  const spring = createSpring(1, options, ([value]) => (seen = value))
  spring.to(100)
  play(5)
  spring.to(0)
  expect(frames).toHaveLength(1)
  play()
  expect(seen).toBe(0)
})

test('jump lands at once and leaves nothing running', () => {
  let seen = NaN
  const spring = createSpring(1, options, ([value]) => (seen = value))
  spring.to(100)
  spring.jump(7)
  expect(seen).toBe(7)
  expect(frames).toHaveLength(0)
})
