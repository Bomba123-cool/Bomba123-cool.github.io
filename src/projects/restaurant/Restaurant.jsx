import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './icons'
import Embers from './Embers'
import FrameScroll from './FrameScroll'
import { Cursor, Intro, Magnetic, SplitText, inPreview, reducedMotion, useReveal } from '../shared/effects'
import { IMG, credits, dishes, menu, nav, pillars, site, story } from './data'

export default function Restaurant() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useReveal()

  return (
    <div className={ready ? 'is-ready' : ''}>
      <Intro storageKey="aurum-intro" onDone={done} duration={1500}>
        <div className="intro-logo text-center text-gold">
          <svg viewBox="0 0 24 24" className="mx-auto h-14 w-14" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
            <path pathLength="1" d="M3 17h18M4 17 3 7l5 4 4-6 4 6 5-4-1 10M12 5V3" />
          </svg>
          <div className="mt-5 font-serif text-6xl tracking-[0.3em] text-ivory sm:text-7xl"><SplitText text={site.name.toUpperCase()} step={0.07} /></div>
          <div className="intro-line mx-auto mt-5 h-px bg-gold" />
        </div>
      </Intro>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Story />
        <FrameScroll id="kunst" title={<>De kunst van <em className="text-gold">het opdienen</em></>} captions={story} outro="Kunst die je proeft." />
        <Dishes />
        <Menu />
        <Reserve />
      </main>
      <Footer />
      {!inPreview() && (
        <a href="/projecten/" className="demo-pill" data-cursor="Terug">Concept door Sasha P. ↗</a>
      )}
    </div>
  )
}

/* ---------- small building blocks ---------- */

function Logo({ small }) {
  return (
    <a href="#home" className="flex flex-col items-center leading-none text-ivory" aria-label={`${site.name} ${site.sub}`}>
      <Icon name="crown" className={`${small ? 'h-4 w-4' : 'h-5 w-5'} text-gold`} strokeWidth={1.2} />
      <span className={`mt-1 font-serif ${small ? 'text-xl' : 'text-2xl'} tracking-[0.25em]`}>{site.name.toUpperCase()}</span>
      <span className="mt-1 text-[8px] uppercase tracking-[0.45em] text-gold">{site.sub}</span>
    </a>
  )
}

function Kicker({ children, center }) {
  return (
    <p data-reveal="up" className={`mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-gold ${center ? 'justify-center' : ''}`}>
      {children}
    </p>
  )
}

function Title({ text, accent, center, className = '' }) {
  return (
    <h2 data-reveal="up" style={{ '--delay': '.08s' }} className={`font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] text-ivory ${center ? 'text-center' : ''} ${className}`}>
      {text} <em className="text-gold-shine">{accent}</em>
    </h2>
  )
}

function Divider() {
  return (
    <div className="divider flex items-center gap-3 text-gold">
      <span className="h-px w-16 bg-gold/60" /><Icon name="diamond" className="h-3 w-3" /><span className="h-px w-16 bg-gold/60" />
    </div>
  )
}

/* ---------- header ---------- */

function Header() {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      setSolid(scrollY > 40)
      setHidden(scrollY > last && scrollY > 400)
      last = scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition duration-500 ${hidden && !open ? '-translate-y-full' : ''} ${solid || open ? 'border-b border-line bg-night/85 backdrop-blur-md' : ''}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Logo small />
        <ul className="hidden items-center gap-8 xl:flex">
          {nav.map((l) => <li key={l.id}><a href={`#${l.id}`} className="nav-link">{l.label}</a></li>)}
        </ul>
        <a href="#reserveren" className="btn-outline hidden sm:inline-flex" data-cursor="Reserveer">Reserveer een tafel</a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="text-ivory xl:hidden">
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </nav>
      <div className={`mobile-menu xl:hidden ${open ? 'open' : ''}`}>
        <ul className="px-6 pb-8">
          {nav.map((l, i) => (
            <li key={l.id} style={{ '--i': i }}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-serif text-3xl text-ivory">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function useParallax(ref) {
  // smoothed cursor (-1…1) and scroll position as CSS variables, like on the barber site
  useEffect(() => {
    const el = ref.current
    if (reducedMotion()) return
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }
    let raf = 0, sy = -1
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    const onLeave = () => { target.x = 0; target.y = 0 }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const y = Math.min(scrollY, innerHeight * 1.2)
      const dx = target.x - cur.x, dy = target.y - cur.y
      if (y === sy && Math.abs(dx) < 0.0005 && Math.abs(dy) < 0.0005) return
      cur.x += dx * 0.06; cur.y += dy * 0.06; sy = y
      el.style.setProperty('--px', cur.x.toFixed(4))
      el.style.setProperty('--py', cur.y.toFixed(4))
      el.style.setProperty('--sy', `${y.toFixed(1)}px`)
      el.style.setProperty('--sp', (y / innerHeight).toFixed(4))
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave) }
  }, [ref])
}

function Hero() {
  const ref = useRef(null)
  useParallax(ref)
  const badges = [['star', 'Seizoenskeuken'], ['award', 'Bekroonde chef'], ['gem', 'Beste ingrediënten']]

  return (
    <section id="home" ref={ref} className="hero relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="hero-photo absolute inset-y-0 right-0 w-full lg:w-[64%]" aria-hidden="true">
        <img src={`${IMG}hero.jpg`} alt="" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-[50%_60%]" />
      </div>
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="hero-shade pointer-events-none absolute inset-0" />
      <Embers className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="hero-content relative mx-auto w-full max-w-7xl px-6 pb-24 pt-32 lg:px-10">
        <p className="hero-fade mb-7 text-xs uppercase tracking-[0.4em] text-gold" style={{ '--d': '.2s' }}>Welkom bij {site.name}</p>
        <h1 className="font-serif text-[clamp(3.2rem,8vw,7.2rem)] font-medium leading-[0.98] text-ivory">
          <span className="block"><SplitText text="Waar elegantie" delay={0.3} step={0.03} /></span>
          <span className="block">
            <em className="text-gold-shine"><SplitText text="smaak" delay={0.75} step={0.05} /></em>
            <SplitText text="ontmoet" delay={0.95} step={0.03} />
          </span>
        </h1>
        <div className="hero-fade mt-8" style={{ '--d': '1.2s' }}><Divider /></div>
        <p className="hero-fade mt-7 max-w-md text-base leading-relaxed text-mute" style={{ '--d': '1.3s' }}>
          Beleef de kunst van fine dining: seizoensgerechten met pure smaken, een warme ambiance en avonden die je niet snel vergeet.
        </p>
        <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ '--d': '1.45s' }}>
          <Magnetic><a href="#menu" className="btn-gold" data-cursor="Menu">Bekijk menu</a></Magnetic>
          <Magnetic><a href="#reserveren" className="btn-outline" data-cursor="Reserveer">Reserveer nu</a></Magnetic>
        </div>
        <ul className="hero-fade mt-14 flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.25em] text-gold" style={{ '--d': '1.6s' }}>
          {badges.map(([icon, label]) => (
            <li key={label} className="flex items-center gap-2"><Icon name={icon} className="h-4 w-4" />{label}</li>
          ))}
        </ul>
      </div>

      <a href="#verhaal" className="scroll-cue hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block" style={{ '--d': '1.8s' }} aria-label="Scroll naar beneden"><span /></a>
    </section>
  )
}

/* ---------- story ---------- */

function Story() {
  // the photo slides inside its frame while you scroll (inner parallax)
  const frame = useRef(null)
  useEffect(() => {
    const el = frame.current
    if (reducedMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight // -1 … 1 around the centre
      el.style.setProperty('--inner', `${(p * -40).toFixed(1)}px`)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="verhaal" className="relative border-t border-line bg-panel">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-36">
        <div data-reveal="clip">
          <div className="clip-inner">
            <a href="#kunst" ref={frame} className="story-photo group relative block aspect-[4/3] overflow-hidden" data-cursor="Bekijk">
              <img src={`${IMG}zaal.jpg`} alt="Het restaurant met warme verlichting en gedekte tafels" loading="lazy" className="absolute inset-0 h-[120%] w-full object-cover" />
              <span className="absolute inset-0 bg-night/30 transition duration-500 group-hover:bg-night/10" />
              <span className="play absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/70 text-ivory">
                <Icon name="play" className="ml-1 h-6 w-6" />
              </span>
            </a>
          </div>
        </div>

        <div>
          <Kicker>Ons verhaal</Kicker>
          <Title text="Een passie voor" accent="perfectie" />
          <p data-reveal="up" style={{ '--delay': '.15s' }} className="mt-7 max-w-lg leading-relaxed text-mute">
            Bij {site.name} is uit eten meer dan een maaltijd — het is een ervaring. Onze chefs combineren vakmanschap met de beste producten
            van het seizoen. Het resultaat: gerechten die je blijft herinneren, lang na de laatste hap.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.title} data-reveal="up" style={{ '--delay': `${0.2 + i * 0.1}s` }} className="pillar">
                <Icon name={p.icon} className="h-9 w-9 text-gold" strokeWidth={1} />
                <h3 className="mt-4 text-[11px] uppercase tracking-[0.25em] text-ivory">{p.title}</h3>
                <p className="mt-2 text-sm text-mute">{p.text}</p>
              </li>
            ))}
          </ul>
          <div data-reveal="up" style={{ '--delay': '.5s' }} className="mt-12">
            <a href="#kunst" className="btn-outline">Bekijk hoe wij werken</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- signature dishes: vertical scroll moves the row sideways ---------- */

function Dishes() {
  const section = useRef(null)
  const track = useRef(null)
  const [count, setCount] = useState(1)

  useEffect(() => {
    const sec = section.current, tr = track.current
    const pinned = () => innerWidth >= 1024 && !reducedMotion()
    let raf = 0, dist = 0
    const measure = () => {
      if (!pinned()) { sec.style.height = ''; tr.style.transform = ''; return }
      dist = Math.max(0, tr.scrollWidth - innerWidth + 80)
      sec.style.height = `${innerHeight + dist}px`
    }
    const update = () => {
      raf = 0
      if (!pinned()) return
      const r = sec.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - innerHeight || 1)))
      tr.style.transform = `translate3d(${-p * dist}px, 0, 0)`
      setCount(Math.min(dishes.length, 1 + Math.floor(p * dishes.length * 0.999)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    const onResize = () => { measure(); update() }
    measure(); update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="gerechten" ref={section} className="relative border-t border-line">
      <div className="dishes-stage lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-6 pt-28 lg:px-10 lg:pt-20">
          <div>
            <Kicker>Onze specialiteiten</Kicker>
            <Title text="Signature" accent="gerechten" />
          </div>
          <div data-reveal="up" className="flex items-center gap-6">
            <span className="hidden font-serif text-2xl text-ivory lg:block">
              <span className="text-gold">0{count}</span> <span className="text-mute">/ 0{dishes.length}</span>
            </span>
            <a href="#menu" className="btn-outline">Bekijk het hele menu</a>
          </div>
        </div>

        <div ref={track} className="dish-track mt-14 flex gap-6 overflow-x-auto px-6 pb-24 lg:overflow-visible lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pb-10">
          {dishes.map((d, i) => (
            <article key={d.name} data-reveal="up" style={{ '--delay': `${i * 0.1}s` }} className="dish group w-[78vw] shrink-0 snap-start sm:w-[380px] lg:w-[400px]">
              <div className="dish-img relative aspect-[4/5] overflow-hidden" data-cursor="Proef">
                <img src={`${IMG}${d.img}`} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
                <span className="dish-frame pointer-events-none absolute inset-3" />
                <span className="absolute left-4 top-4 font-serif text-lg italic text-ivory/90">0{i + 1}</span>
              </div>
              <div className="border-x border-b border-line p-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{d.course}</p>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl text-ivory">{d.name}</h3>
                  <span className="font-serif text-2xl text-gold">€{d.price}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mute">{d.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- full menu with a photo that follows the cursor ---------- */

function Menu() {
  const [tab, setTab] = useState(0)
  const [active, setActive] = useState(null)
  const box = useRef(null)
  const preview = useRef(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || reducedMotion()) return
    const el = box.current, pv = preview.current
    const pos = { x: 0, y: 0 }, cur = { x: 0, y: 0 }
    let raf = 0
    const move = (e) => { const r = el.getBoundingClientRect(); pos.x = e.clientX - r.left; pos.y = e.clientY - r.top }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const vx = pos.x - cur.x
      cur.x += vx * 0.12; cur.y += (pos.y - cur.y) * 0.12
      // lean in the direction of movement
      pv.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) translate(-50%, -50%) rotate(${Math.max(-12, Math.min(12, vx * 0.08))}deg)`
    }
    el.addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move) }
  }, [])

  return (
    <section id="menu" className="relative border-t border-line bg-panel">
      <div className="mx-auto max-w-5xl px-6 py-28 lg:py-36">
        <div className="text-center">
          <Kicker center>Het menu</Kicker>
          <Title text="Proef het" accent="seizoen" center />
        </div>

        <div data-reveal="up" className="mt-12 flex flex-wrap justify-center gap-2" role="tablist">
          {menu.map((m, i) => (
            <button key={m.course} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`tab ${tab === i ? 'active' : ''}`}>{m.course}</button>
          ))}
        </div>

        <div ref={box} className="menu-box relative mt-12" onPointerLeave={() => setActive(null)}>
          <ul key={tab}>
            {menu[tab].items.map((it, i) => (
              <li key={it.name} style={{ '--i': i }} className="menu-row" onPointerEnter={() => setActive(it.img || null)} data-cursor={it.img ? 'Zie' : undefined}>
                <div className="flex items-baseline gap-4">
                  <h3 className="font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] text-ivory">{it.name}</h3>
                  <span className="leader" />
                  <span className="font-serif text-2xl text-gold">€{it.price}</span>
                </div>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-mute">{it.text}</p>
              </li>
            ))}
          </ul>
          <div ref={preview} className={`menu-preview ${active ? 'show' : ''}`} aria-hidden="true">
            {menu.flatMap((m) => m.items).filter((it) => it.img).map((it) => (
              <img key={it.name} src={`${IMG}${it.img}`} alt="" loading="lazy" className={active === it.img ? 'on' : ''} />
            ))}
          </div>
        </div>
        <p data-reveal="up" className="mt-10 text-center text-sm text-mute">Proefmenu van 5 gangen: €89 · met wijnarrangement €135</p>
      </div>
    </section>
  )
}

/* ---------- reservation with a confirmation "ticket" ---------- */

const times = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00']

function Reserve() {
  const bg = useRef(null)
  const [ticket, setTicket] = useState(null)

  useEffect(() => {
    const el = bg.current
    if (reducedMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.parentElement.getBoundingClientRect()
      el.style.transform = `translate3d(0, ${(r.top * -0.25).toFixed(1)}px, 0)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const date = new Date(f.get('datum') + 'T12:00')
    const code = 'AUR-' + Math.random().toString(36).slice(2, 6).toUpperCase()
    setTicket({
      date: date.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }),
      time: f.get('tijd'),
      people: f.get('personen'),
      code,
    })
  }

  return (
    <section id="reserveren" className="relative overflow-hidden border-t border-line">
      <div ref={bg} className="absolute inset-x-0 -top-[20%] h-[140%]" aria-hidden="true">
        <img src={`${IMG}reserveren.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/60" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:px-10 lg:py-32">
        <div>
          <Kicker>Reserveren</Kicker>
          <Title text="Boek je" accent="tafel" />
          <p data-reveal="up" style={{ '--delay': '.15s' }} className="mt-6 max-w-sm leading-relaxed text-mute">
            Reserveer vandaag nog en geniet van een onvergetelijke avond. Voor groepen vanaf 8 personen bellen we je graag even terug.
          </p>
        </div>

        <div data-reveal="up" style={{ '--delay': '.2s' }}>
          {!ticket ? (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]">
              <label className="field">
                <Icon name="calendar" className="h-4 w-4 text-gold" />
                <input required type="date" name="datum" aria-label="Datum" min={new Date().toISOString().slice(0, 10)} />
              </label>
              <label className="field">
                <Icon name="clock" className="h-4 w-4 text-gold" />
                <select name="tijd" aria-label="Tijd" defaultValue="19:00">{times.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
              <label className="field">
                <Icon name="user" className="h-4 w-4 text-gold" />
                <select name="personen" aria-label="Aantal personen" defaultValue="2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'persoon' : 'personen'}</option>)}
                </select>
              </label>
              <button className="btn-gold justify-center" data-cursor="Boek">Vind een tafel</button>
            </form>
          ) : (
            <div className="ticket" role="status">
              <svg className="ticket-border" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><rect x="0.5" y="0.5" width="99" height="99" pathLength="1" /></svg>
              <div className="flex items-center gap-4">
                <span className="ticket-check flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold"><Icon name="check" className="h-6 w-6" strokeWidth={1.6} /></span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Tafel gevonden</p>
                  <p className="font-serif text-3xl text-ivory">Tot snel bij {site.name}</p>
                </div>
              </div>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-dashed border-gold/40 pt-6 text-sm">
                <div><dt className="text-mute">Datum</dt><dd className="mt-1 text-ivory first-letter:uppercase">{ticket.date}</dd></div>
                <div><dt className="text-mute">Tijd</dt><dd className="mt-1 text-ivory">{ticket.time}</dd></div>
                <div><dt className="text-mute">Gasten</dt><dd className="mt-1 text-ivory">{ticket.people}</dd></div>
              </dl>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-mute">
                <span>Code <span className="font-mono text-gold">{ticket.code}</span> · dit is een demo, er is niets geboekt.</span>
                <button onClick={() => setTicket(null)} className="text-ivory underline decoration-gold underline-offset-4">Opnieuw</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- footer ---------- */

function Footer() {
  const [joined, setJoined] = useState(false)
  return (
    <footer className="border-t border-line bg-night">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr_1.4fr] lg:px-10">
        <div>
          <div className="inline-block"><Logo /></div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-mute">{site.name} is meer dan een restaurant — een viering van smaak, traditie en elegantie.</p>
          <div className="mt-6 flex gap-3 text-mute">
            {['camera', 'globe', 'mail'].map((i) => <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full border border-line"><Icon name={i} className="h-4 w-4" /></span>)}
          </div>
        </div>
        <FooterCol title="Snelle links" items={nav.map((n) => [n.label, `#${n.id}`])} />
        <FooterCol title="Informatie" items={[['Cadeaubonnen'], ['Privé-diners'], ['Allergieën'], ['Werken bij']]} />
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-gold">Contact</h4>
          <ul className="mt-6 space-y-3 text-sm text-mute">
            <li className="flex gap-3"><Icon name="pin" className="h-4 w-4 shrink-0 text-gold" />{site.street}<br />{site.city}</li>
            <li className="flex gap-3"><Icon name="phone" className="h-4 w-4 text-gold" />{site.phone}</li>
            <li className="flex gap-3"><Icon name="clock" className="h-4 w-4 text-gold" />{site.hours}</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-gold">Nieuwsbrief</h4>
          <p className="mt-6 text-sm text-mute">Seizoensmenu’s en events als eerste in je inbox.</p>
          <form onSubmit={(e) => { e.preventDefault(); setJoined(true) }} className="mt-4 flex border border-line">
            <input required type="email" maxLength={80} placeholder="Je e-mailadres" aria-label="E-mailadres" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-ivory outline-none placeholder:text-mute/60" />
            <button aria-label="Aanmelden" className="bg-gold px-4 text-night transition hover:bg-gold-2"><Icon name="send" className="h-4 w-4" /></button>
          </form>
          {joined && <p className="mt-3 text-xs text-gold">Bedankt! (demo — er is niets verstuurd)</p>}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-mute md:flex-row md:items-center md:justify-between lg:px-10">
          <span>Conceptwebsite — {site.name} is geen bestaand restaurant. Ontwerp & code door <a href="/" className="text-ivory underline decoration-gold underline-offset-4">Sasha Parchevskyi</a>.</span>
          <span className="flex gap-4">
            {credits.map((c) => <a key={c.url} href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{c.label}</a>)}
          </span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="text-[11px] uppercase tracking-[0.3em] text-gold">{title}</h4>
      <ul className="mt-6 space-y-3 text-sm text-mute">
        {items.map(([label, href]) => (
          <li key={label}>{href ? <a href={href} className="transition hover:text-ivory">{label}</a> : label}</li>
        ))}
      </ul>
    </div>
  )
}
