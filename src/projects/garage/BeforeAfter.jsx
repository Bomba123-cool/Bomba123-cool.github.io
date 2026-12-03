import { useEffect, useRef, useState } from 'react'
import Icon from './icons'
import { reducedMotion } from '../shared/effects'

// Drag to compare: the left part shows the headlight "before" (dull, hazy, dusty — made from
// the same photo with CSS filters), the right part the polished result. An invisible range
// input on top does the dragging, so it also works with the keyboard and on touch screens.
export default function BeforeAfter({ src, alt }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(50)
  const touched = useRef(false)

  // when it scrolls into view, the handle swings once to show that it can move
  useEffect(() => {
    const el = ref.current
    if (reducedMotion()) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now) => {
        if (touched.current) return
        const t = Math.min(1, (now - t0) / 2200)
        setPos(50 + Math.sin(t * Math.PI * 2) * 22 * (1 - t))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div ref={ref} className="ba relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-2" style={{ '--pos': `${pos}%` }} data-cursor="Sleep">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div className="ba-before absolute inset-0" aria-hidden="true">
        <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="ba-dust absolute inset-0" />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur" style={{ opacity: pos > 18 ? 1 : 0, transition: 'opacity .3s' }}>Voor</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-volt px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white" style={{ opacity: pos < 82 ? 1 : 0, transition: 'opacity .3s' }}>Na</span>

      <div className="ba-line pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90 shadow-[0_0_20px_rgb(0_0_0/.4)]">
        <span className="ba-knob absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-xl">
          <Icon name="drag" className="h-6 w-6" strokeWidth={2} />
        </span>
      </div>

      <input
        type="range" min="0" max="100" step="0.5" value={pos}
        onChange={(e) => { touched.current = true; setPos(+e.target.value) }}
        onPointerDown={() => (touched.current = true)}
        aria-label="Schuif om voor en na te vergelijken"
      />
    </div>
  )
}
