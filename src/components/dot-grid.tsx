'use client'

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { useReducedMotion } from '@/components/use-reduced-motion'

export interface DotGridHandle {
  setPointer: (x: number | null, y: number | null) => void
}

const SPACING = 28
const RADIUS = 140
const DECAY = 0.88

function gridDimensions(width: number, height: number) {
  const cols = Math.floor(width / SPACING) + 1
  const rows = Math.floor(height / SPACING) + 1
  return { cols, rows, total: cols * rows }
}

/** The `--brand` token as "r g b" channels, so the canvas follows globals.css. */
function readBrand() {
  return getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '159 79 157'
}

function dotColor(brand: string, alpha: number) {
  return `rgb(${brand} / ${alpha})`
}

function baseDotColor(brand: string, isDark: boolean) {
  return dotColor(brand, isDark ? 0.1 : 0.12)
}

/**
 * Canvas dot grid, pointer-reactive. Rendered inside a positioned parent
 * (the hero section); the parent forwards pointer coordinates via the
 * imperative `setPointer` handle since the canvas itself is pointer-events-none.
 */
export const DotGrid = forwardRef<DotGridHandle>(function DotGrid(_props, ref) {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const rafRef = useRef<number | null>(null)
  const sizeRef = useRef({ width: 0, height: 0 })
  const intensitiesRef = useRef<Float32Array>(new Float32Array(0))
  const wakeRef = useRef<(() => void) | null>(null)

  useImperativeHandle(ref, () => ({
    setPointer: (x, y) => {
      pointerRef.current = x === null || y === null ? null : { x, y }
      wakeRef.current?.()
    },
  }), [])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    // Read once: the brand hue is the same in both themes.
    const brand = readBrand()

    function drawStatic() {
      const { width, height } = sizeRef.current
      const isDark = document.documentElement.classList.contains('dark')
      ctx!.clearRect(0, 0, width, height)
      ctx!.fillStyle = baseDotColor(brand, isDark)
      // One path for the whole grid: a single fill instead of one per dot.
      ctx!.beginPath()
      for (let py = 0; py <= height; py += SPACING) {
        for (let px = 0; px <= width; px += SPACING) {
          ctx!.moveTo(px + 1, py)
          ctx!.arc(px, py, 1, 0, Math.PI * 2)
        }
      }
      ctx!.fill()
    }

    function resize() {
      const rect = container!.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas!.width = rect.width * dpr
      canvas!.height = rect.height * dpr
      canvas!.style.width = `${rect.width}px`
      canvas!.style.height = `${rect.height}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      sizeRef.current = { width: rect.width, height: rect.height }
      intensitiesRef.current = new Float32Array(gridDimensions(rect.width, rect.height).total)
      // Resizing a canvas wipes it, and no pointer may ever come to redraw it.
      drawStatic()
      wakeRef.current?.()
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    if (reduce) {
      return () => resizeObserver.disconnect()
    }

    function loop() {
      rafRef.current = null
      const { width, height } = sizeRef.current
      const intensities = intensitiesRef.current
      const pointer = pointerRef.current
      const isDark = document.documentElement.classList.contains('dark')
      let changed = false

      ctx!.clearRect(0, 0, width, height)

      // Idle dots are identical, so they go into one path filled once;
      // only the handful of lit dots near the pointer need their own fill.
      const lit: number[] = []
      ctx!.fillStyle = baseDotColor(brand, isDark)
      ctx!.beginPath()

      let idx = 0
      const radiusSquared = RADIUS * RADIUS
      for (let py = 0; py <= height; py += SPACING) {
        for (let px = 0; px <= width; px += SPACING, idx++) {
          const previous = intensities[idx] ?? 0
          let intensity = previous
          if (pointer) {
            const dx = px - pointer.x
            const dy = py - pointer.y
            const distSquared = dx * dx + dy * dy
            if (distSquared < radiusSquared) {
              intensity = Math.max(intensity, 1 - Math.sqrt(distSquared) / RADIUS)
            }
          }
          intensity *= DECAY
          if (intensity < 0.01) intensity = 0
          intensities[idx] = intensity
          if (Math.abs(intensity - previous) > 0.0005) changed = true

          if (intensity > 0) {
            lit.push(px, py, intensity)
          } else {
            ctx!.moveTo(px + 1, py)
            ctx!.arc(px, py, 1, 0, Math.PI * 2)
          }
        }
      }
      ctx!.fill()

      for (let i = 0; i < lit.length; i += 3) {
        const intensity = lit[i + 2]
        ctx!.fillStyle = dotColor(brand, 0.5 * intensity)
        ctx!.beginPath()
        ctx!.arc(lit[i], lit[i + 1], 1 + 2.2 * intensity, 0, Math.PI * 2)
        ctx!.fill()
      }

      // Under a resting pointer the glow settles within a few frames; stop
      // there instead of redrawing the same picture until the pointer leaves.
      if (changed) {
        rafRef.current = requestAnimationFrame(loop)
      }
    }

    let visible = false
    function wake() {
      if (visible && rafRef.current === null) rafRef.current = requestAnimationFrame(loop)
    }
    wakeRef.current = wake

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        wake()
      } else if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    })
    intersectionObserver.observe(container)

    return () => {
      wakeRef.current = null
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [reduce])

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
})
