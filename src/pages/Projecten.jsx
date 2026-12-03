import { useEffect, useRef, useState } from 'react'
import PageShell from '../components/PageShell'
import { Eyebrow, Icon } from '../components/ui'
import { projects } from '../data'

// The real site, running live in a scaled-down iframe (desktop width 1440px).
// Only loaded once the card is close to the screen.
function LivePreview({ url, title }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1440))
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '300px' })
    ro.observe(el)
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  return (
    <div ref={box} className="relative aspect-[16/10] overflow-hidden bg-bg">
      {near && scale > 0 && (
        <iframe src={url} title={`Voorbeeld: ${title}`} loading="lazy" tabIndex={-1} aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
          style={{ width: 1440, height: 900, transform: `scale(${scale})` }} />
      )}
    </div>
  )
}

function ProjectCard({ p, index }) {
  return (
    <article className="card group overflow-hidden">
      <a href={p.url} className="block" aria-label={`Bekijk ${p.title} live`}>
        {/* browser frame */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <span className="flex-1 truncate rounded-md border border-line bg-white/[0.03] px-3 py-1 text-center text-xs text-slate-500">
            bomba123-cool.github.io{p.url}
          </span>
        </div>
        <div className="relative">
          <LivePreview url={p.url} title={p.title} />
          <div className="absolute inset-0 flex items-center justify-center bg-bg/60 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
            <span className="btn-primary translate-y-3 transition duration-300 group-hover:translate-y-0">Bekijk live <Icon name="arrow" className="h-4 w-4" /></span>
          </div>
        </div>
      </a>

      <div className="grid gap-8 border-t border-line p-7 md:grid-cols-[1.3fr_1fr] md:p-9">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-mint">0{index + 1}</span>
            <span className="chip text-mint">{p.type}</span>
            <span className="chip text-slate-400">{p.year}</span>
          </div>
          <h2 className="mt-4 text-3xl font-light text-white">{p.title}</h2>
          <p className="mt-3 text-slate-400">{p.text}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tech.map((t) => <span key={t} className="chip text-slate-300">{t}</span>)}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.14em] text-slate-500">Highlights</div>
          <ul className="mt-4 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />{f}
              </li>
            ))}
          </ul>
          <a href={p.url} className="btn-ghost mt-7">Open website <Icon name="arrow" className="h-4 w-4" /></a>
        </div>
      </div>
    </article>
  )
}

export default function Projecten() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 md:pt-40">
        <Eyebrow>Projecten</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Websites die ik heb <span className="accent">ontworpen en gebouwd</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-400">
          Elk project is met de hand gecodeerd, volledig responsive en vol details: animaties, interactie en snelle laadtijden.
          Beweeg over een voorbeeld en open de website om hem echt te proberen.
        </p>

        <div className="mt-16 space-y-10">
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </div>

        {/* call to action */}
        <div className="card relative mt-10 overflow-hidden p-8 text-center md:p-12">
          <div className="glow pointer-events-none absolute -bottom-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2" />
          <div className="relative">
            <p className="text-sm text-mint">Volgende project</p>
            <h2 className="mt-3 text-3xl font-light text-white sm:text-4xl">Jouw website <span className="accent">hier?</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">Heb je een bedrijf, winkel of idee? Ik bouw een website die net zo opvalt — op maat, snel en klaar voor mobiel.</p>
            <a href="/#contact" className="btn-primary mt-8">Neem contact op <Icon name="arrow" className="h-4 w-4" /></a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
