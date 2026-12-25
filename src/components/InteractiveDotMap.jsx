import { useEffect, useRef } from 'react'
import worldMapSrc from '../assets/world-map-dots.jpg'

// Interpolate RGB between pale steel blue, royal blue, and bright teal
function lerpColor(t) {
  const c0 = [166, 194, 222] // #a6c2de resting dot
  const c1 = [7, 75, 181]    // #074bb5 lifted mid
  const c2 = [4, 183, 165]   // #04b7a5 peak highlight
  const [a, b, k] = t < 0.55 ? [c0, c1, t / 0.55] : [c1, c2, (t - 0.55) / 0.45]
  const r = Math.round(a[0] + (b[0] - a[0]) * k)
  const g = Math.round(a[1] + (b[1] - a[1]) * k)
  const bl = Math.round(a[2] + (b[2] - a[2]) * k)
  return `rgb(${r},${g},${bl})`
}

export default function InteractiveDotMap({ focusPoint, className = '' }) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ active: false, x: 0.68, y: 0.53 })
  const focusRef = useRef(focusPoint)
  const triggerRef = useRef(() => {})

  useEffect(() => {
    focusRef.current = focusPoint
    triggerRef.current()
  }, [focusPoint])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let rafId = null
    let dots = []
    let width = 0
    let height = 0
    let dpr = 1

    const img = new Image()
    img.src = worldMapSrc

    const sampleDots = () => {
      const cols = 114
      const rows = 64
      const off = document.createElement('canvas')
      off.width = cols * 2
      off.height = rows * 2
      const octx = off.getContext('2d', { willReadFrequently: true })
      if (!octx) return
      octx.fillStyle = '#ffffff'
      octx.fillRect(0, 0, off.width, off.height)
      octx.drawImage(img, 0, 0, off.width, off.height)
      const data = octx.getImageData(0, 0, off.width, off.height).data

      const extracted = []
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          let sum = 0
          let minLum = 255
          for (let dy = 0; dy < 2; dy += 1) {
            for (let dx = 0; dx < 2; dx += 1) {
              const px = ((r * 2 + dy) * off.width + (c * 2 + dx)) * 4
              const lum = data[px] * 0.299 + data[px + 1] * 0.587 + data[px + 2] * 0.114
              sum += lum
              if (lum < minLum) minLum = lum
            }
          }
          const avg = sum / 4
          if (avg < 241 || minLum < 224) {
            extracted.push({
              nx: (c + 0.5) / cols,
              ny: (r + 0.5) / rows,
              z: 0,
              vz: 0,
            })
          }
        }
      }
      dots = extracted
      resize()
      draw(true)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }

    const draw = (staticPass = false) => {
      if (!width || !height || !dots.length) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const ptr = pointerRef.current
      const focal = ptr.active ? ptr : focusRef.current
      const hasFocal = Boolean(focal && !reduceMotion)
      const radius = width * (ptr.active ? 0.145 : 0.115)
      const maxLift = width * (ptr.active ? 0.024 : 0.017)
      const baseR = Math.max(1.5, Math.min(2.65, width / 335))

      let moving = false
      const elevated = []

      // Pass 1: flat resting dots + physics update
      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i]
        const px = dot.nx * width
        const py = dot.ny * height

        let target = 0
        if (hasFocal) {
          const dx = px - focal.x * width
          const dy = py - focal.y * height
          const dist = Math.hypot(dx, dy)
          if (dist < radius) {
            const norm = dist / radius
            const dome = (Math.cos(norm * Math.PI) + 1) * 0.5
            target = ptr.active ? dome : dome * 0.72
          }
        }

        if (staticPass || reduceMotion) {
          dot.z = target
          dot.vz = 0
        } else {
          // Buttery spring-damping for Hostinger-style smooth rise & settle
          const stiffness = 0.16
          const damping = 0.72
          dot.vz = (dot.vz + (target - dot.z) * stiffness) * damping
          dot.z += dot.vz
          if (Math.abs(dot.z - target) > 0.002 || Math.abs(dot.vz) > 0.002) {
            moving = true
          } else {
            dot.z = target
            dot.vz = 0
          }
        }

        if (dot.z > 0.06) {
          elevated.push({ px, py, z: dot.z })
        } else {
          ctx.fillStyle = '#a8c3df'
          ctx.beginPath()
          ctx.arc(px, py, baseR, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Pass 2: soft grounded drop shadows under lifted dots (depth cue)
      if (elevated.length) {
        elevated.sort((a, b) => a.z - b.z)
        for (let i = 0; i < elevated.length; i += 1) {
          const { px, py, z } = elevated[i]
          ctx.fillStyle = `rgba(7, 75, 181, ${(0.08 + z * 0.16).toFixed(3)})`
          ctx.beginPath()
          ctx.ellipse(px, py + baseR * 0.9, baseR * (1 + z * 0.55), baseR * (0.45 + z * 0.25), 0, 0, Math.PI * 2)
          ctx.fill()
        }

        // Pass 3: elevated glowing dots sorted back-to-front
        for (let i = 0; i < elevated.length; i += 1) {
          const { px, py, z } = elevated[i]
          const liftY = py - z * maxLift
          const r = baseR * (1 + z * 1.18)
          ctx.fillStyle = lerpColor(Math.min(1, z))
          ctx.beginPath()
          ctx.arc(px, liftY, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (moving && !disposed) {
        rafId = requestAnimationFrame(() => draw(false))
      } else {
        rafId = null
      }
    }

    const startLoop = () => {
      if (disposed || rafId !== null || !dots.length) return
      rafId = requestAnimationFrame(() => draw(false))
    }

    triggerRef.current = startLoop

    const handleMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointerRef.current = {
        active: true,
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      }
      startLoop()
    }

    const handleLeave = () => {
      pointerRef.current.active = false
      startLoop()
    }

    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => {
      resize()
      draw(true)
    }) : null
    ro?.observe(canvas)

    canvas.addEventListener('pointermove', handleMove, { passive: true })
    canvas.addEventListener('pointerleave', handleLeave)
    canvas.addEventListener('pointercancel', handleLeave)

    img.addEventListener('load', () => {
      if (!disposed) sampleDots()
    })
    if (img.complete && img.naturalWidth) {
      sampleDots()
    }

    return () => {
      disposed = true
      if (rafId !== null) cancelAnimationFrame(rafId)
      ro?.disconnect()
      canvas.removeEventListener('pointermove', handleMove)
      canvas.removeEventListener('pointerleave', handleLeave)
      canvas.removeEventListener('pointercancel', handleLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`interactive-dot-map ${className}`}
      role="img"
      aria-label="Interactive world map showing Patsonic Power Tech LLP global presence across 10 countries"
    />
  )
}
