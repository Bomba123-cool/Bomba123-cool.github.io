import { useEffect, useRef } from 'react'
import { reducedMotion } from '../shared/effects'

// Warm golden sparks drifting up through the hero, like candle light.
// They glide away from the cursor a little. Paused when off screen.
export default function Embers({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const cv = ref.current, ctx = cv.getContext('2d')
    let w = 0, h = 0, raf = 0, running = false
    const mouse = { x: -999, y: -999 }
    let sparks = []

    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      life: 0.4 + Math.random() * 0.6,
      vx: 0,
    })

    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, w / 18))
      sparks = Array.from({ length: count }, () => spawn(true))
    }

    function frame(t) {
      if (running) raf = requestAnimationFrame(frame)
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const s of sparks) {
        const dx = s.x - mouse.x, dy = s.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 22000) s.vx += (dx / Math.sqrt(d2 + 1)) * 0.06
        s.vx *= 0.96
        s.x += Math.sin(t * 0.001 + s.phase) * 0.25 + s.vx
        s.y -= s.vy
        if (s.y < -10 || s.x < -20 || s.x > w + 20) Object.assign(s, spawn(false))
        // fade in near the bottom, out near the top
        const a = Math.min(1, (h - s.y) / 120) * Math.min(1, s.y / (h * 0.5)) * s.life
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4)
        g.addColorStop(0, `rgba(255, 214, 150, ${a})`)
        g.addColorStop(1, 'rgba(214, 166, 92, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const host = cv.parentElement
    const move = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const leave = () => { mouse.x = mouse.y = -999 }
    host.addEventListener('pointermove', move, { passive: true })
    host.addEventListener('pointerleave', leave)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(frame) }
      if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf) }
    })
    size()
    io.observe(cv)
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    return () => {
      running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
