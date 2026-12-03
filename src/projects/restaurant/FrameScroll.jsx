import { useEffect, useRef } from 'react'
import { reducedMotion } from '../shared/effects'

// Apple-style scroll video: the clip is stored as a sequence of JPG frames and drawn on a
// canvas, frame by frame, as you scroll (like Apple's product pages). The section is
// several screens tall; its inner stage stays pinned while the card grows to full screen,
// captions come and go, and a closing headline lands at the end.

const N = 72
const src = (i) => `/projecten/restaurant/frames/frame-${String(i + 1).padStart(3, '0')}.jpg`
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// 0 → 1 between a and b
const range = (p, a, b) => clamp((p - a) / (b - a))

export default function FrameScroll({ id, title, captions, outro }) {
  const section = useRef(null)
  const stage = useRef(null)
  const canvas = useRef(null)
  const caps = useRef([])
  const bar = useRef(null)

  useEffect(() => {
    const sec = section.current, st = stage.current, cv = canvas.current
    const ctx = cv.getContext('2d')
    const reduced = reducedMotion()
    const step = innerWidth < 768 ? 2 : 1 // phones load every second frame
    const frames = new Array(N)
    let loaded = false, raf = 0, cur = 0, shown = -1, running = false

    function load() {
      if (loaded) return
      loaded = true
      for (let i = 0; i < N; i += step) {
        const img = new Image()
        img.decoding = 'async'
        img.src = src(i)
        img.onload = () => { frames[i] = img; if (Math.abs(i - cur) <= step) shown = -1 }
        frames[i] = frames[i] || null
      }
    }

    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      cv.width = cv.clientWidth * dpr
      cv.height = cv.clientHeight * dpr
      shown = -1
    }

    // nearest frame that has finished loading
    function nearest(i) {
      for (let d = 0; d < N; d++) {
        if (frames[i - d]) return frames[i - d]
        if (frames[i + d]) return frames[i + d]
      }
      return null
    }

    function draw(i) {
      const img = nearest(i)
      if (!img) return
      // object-fit: cover
      const cw = cv.width, ch = cv.height
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const w = img.naturalWidth * s, h = img.naturalHeight * s
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
    }

    function tick() {
      if (running) raf = requestAnimationFrame(tick)
      const r = sec.getBoundingClientRect()
      const p = clamp(-r.top / (r.height - innerHeight))

      // 1. the card grows from a small rounded frame to full screen
      const grow = reduced ? 1 : 1 - Math.pow(1 - range(p, 0, 0.16), 3)
      st.style.setProperty('--grow', grow.toFixed(4))
      // 2. scrub the video: frames follow the scroll, eased for a silky feel
      const target = range(p, 0.06, 0.94) * (N - 1)
      cur += (target - cur) * 0.25
      const i = Math.round(cur / step) * step
      if (i !== shown) { draw(i); shown = i }
      // 3. captions fade/slide in and out over their own scroll range
      captions.forEach((c, k) => {
        const el = caps.current[k]
        const t = range(p, c.from, c.from + 0.06) * (1 - range(p, c.to - 0.06, c.to))
        el.style.opacity = t.toFixed(3)
        el.style.transform = `translateY(${(1 - t) * 40}px)`
      })
      // 4. closing headline + darkening
      st.style.setProperty('--outro', range(p, 0.9, 1).toFixed(4))
      bar.current.style.transform = `scaleX(${p.toFixed(4)})`
    }

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        load()
        if (!running) { running = true; raf = requestAnimationFrame(tick) }
      } else {
        running = false
        cancelAnimationFrame(raf)
      }
    }, { rootMargin: '150% 0px' }) // start loading frames well before the section arrives
    io.observe(sec)
    size()
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect() }
  }, [captions])

  return (
    <section id={id} ref={section} className="frame-scroll relative" style={{ height: '480vh' }}>
      <div ref={stage} className="frame-stage sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <h2 className="frame-title pointer-events-none absolute inset-x-0 top-[9vh] px-6 text-center font-serif text-[clamp(2.4rem,6vw,5rem)] leading-none text-ivory">
          {title}
        </h2>

        <div className="frame-card relative h-full w-full overflow-hidden">
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-label="Video: een chef maakt een dessert op" role="img" />
          <div className="frame-shade pointer-events-none absolute inset-0" />
        </div>

        {captions.map((c, k) => (
          <div key={c.kicker} ref={(el) => (caps.current[k] = el)} className="frame-caption pointer-events-none absolute bottom-[14vh] left-6 max-w-xl opacity-0 lg:left-16">
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-gold">{c.kicker}</p>
            <p className="font-serif text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.05] text-ivory">{c.text}</p>
          </div>
        ))}

        <div className="frame-outro pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="font-serif text-[clamp(3rem,9vw,8rem)] italic leading-none text-gold-shine">{outro}</p>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-line">
          <div ref={bar} className="h-full origin-left bg-gold" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  )
}
