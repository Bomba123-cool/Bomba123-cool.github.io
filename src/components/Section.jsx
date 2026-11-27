import { useEffect, useRef } from 'react'
import { Accent, Eyebrow } from './ui'

export default function Section({ id, number, label, title, aside, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id={id} className="border-t border-line px-5 py-24 sm:px-8">
      <div ref={ref} className="reveal mx-auto max-w-6xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow number={number}>{label}</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-light leading-tight text-white sm:text-4xl">
              <Accent text={title} />
            </h2>
          </div>
          {aside}
        </div>
        {children}
      </div>
    </section>
  )
}
