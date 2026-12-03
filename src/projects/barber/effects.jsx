import { useEffect, useRef, useState } from 'react'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
// inside the portfolio's preview iframe: no intro, no custom cursor
export const inPreview = () => window.self !== window.top

// Adds .in to every [data-reveal] element once it scrolls into view.
// Variants are pure CSS: data-reveal="up" | "left" | "right" | "clip" | "scale"
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (reducedMotion()) return els.forEach((el) => el.classList.add('in'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Heading whose letters rise one by one out of a mask
export function SplitText({ text, className = '', delay = 0, step = 0.035 }) {
  let i = 0
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <span key={wi} aria-hidden="true" className="split-word">
          {[...word].map((ch) => (
            <span key={i} className="split-char" style={{ '--d': `${delay + i++ * step}s` }}>{ch}</span>
          ))}
          {' '}
        </span>
      ))}
    </span>
  )
}

// Paragraph whose words light up as you scroll past it
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const words = text.split(' ')
  useEffect(() => {
    const el = ref.current
    const spans = el.querySelectorAll('span')
    if (reducedMotion()) return spans.forEach((s) => s.classList.add('lit'))
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the top enters at 85% of the screen, 1 when the bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)))
      const n = Math.round(p * spans.length)
      spans.forEach((s, i) => s.classList.toggle('lit', i < n))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <span key={i} className="scroll-word">{w} </span>)}
    </p>
  )
}

// Number that counts up when it becomes visible
export function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return setN(value)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), dur = 1600
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur)
        setN(Math.round(value * (1 - Math.pow(1 - p, 4))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [value])
  return <span ref={ref}>{n}{suffix}</span>
}

// Element that leans toward the cursor while hovered
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left - r.width / 2) * strength
      const y = (e.clientY - r.top - r.height / 2) * strength
      el.style.transform = `translate(${x}px, ${y}px)`
    }
    const leave = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])
  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>
}

// Custom cursor: a dot plus a lagging ring that grows over links and shows a label
export function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches && !reducedMotion() && !inPreview())

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }, ringPos = { ...pos }
    let raf = 0
    const move = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`
      const target = e.target.closest?.('a, button, [data-cursor], input, select, textarea')
      ring.current.classList.toggle('is-hover', !!target)
      setLabel(target?.dataset?.cursor || '')
    }
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16
      ringPos.y += (pos.y - ringPos.y) * 0.16
      ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`
      raf = requestAnimationFrame(loop)
    }
    const down = () => ring.current.classList.add('is-down')
    const up = () => ring.current.classList.remove('is-down')
    const out = (e) => { if (!e.relatedTarget) { dot.current.style.opacity = 0; ring.current.style.opacity = 0 } }
    const over = () => { dot.current.style.opacity = ''; ring.current.style.opacity = '' }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerout', out)
    document.addEventListener('pointerover', over)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerout', out)
      document.removeEventListener('pointerover', over)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span className={label ? 'show' : ''}>{label}</span></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

// Opening curtain: the name, a growing line, then the panel lifts away
export function Intro({ name, onDone }) {
  const [skip] = useState(() => reducedMotion() || inPreview() || sessionStorage.getItem('scherp-intro'))
  useEffect(() => {
    if (skip) return onDone()
    sessionStorage.setItem('scherp-intro', '1')
    const t = setTimeout(onDone, 1250)
    return () => clearTimeout(t)
  }, [skip, onDone])
  if (skip) return null
  return (
    <div className="intro" aria-hidden="true">
      <div className="text-center">
        <div className="intro-name font-display text-6xl font-semibold uppercase tracking-[0.2em] text-cream sm:text-8xl">
          <SplitText text={name} step={0.06} />
        </div>
        <div className="intro-line mx-auto mt-6 h-px bg-brass" />
      </div>
    </div>
  )
}

// Scroll speed as a CSS variable (--skew) on <html>, used to lean the marquee
export function useScrollSkew() {
  useEffect(() => {
    if (reducedMotion()) return
    let last = scrollY, skew = 0, raf = 0
    const loop = () => {
      const v = scrollY - last
      last = scrollY
      skew += (Math.max(-12, Math.min(12, v * 0.35)) - skew) * 0.12
      document.documentElement.style.setProperty('--skew', `${skew.toFixed(2)}deg`)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
}
