import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './icons'
import { Cursor, CountUp, Intro, Magnetic, inPreview, reducedMotion, ScrollWords, SplitText, useReveal, useScrollSkew } from '../shared/effects'
import { about, gallery, hours, nav, services, shop, stats, values } from './data'

export default function Barber() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useReveal()
  useScrollSkew()

  return (
    <div className={ready ? 'is-ready' : ''}>
      <Intro storageKey="scherp-intro" onDone={done}>
        <div className="text-center">
          <div className="font-display text-6xl font-semibold uppercase tracking-[0.2em] text-cream sm:text-8xl">
            <SplitText text={shop.name} step={0.06} />
          </div>
          <div className="intro-line mx-auto mt-6 h-px bg-brass" />
        </div>
      </Intro>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Values />
        <Services />
        <About />
        <Gallery />
        <Visit />
        <Booking />
      </main>
      <Footer />
      {!inPreview() && (
        <a href="/projecten/" className="demo-pill" data-cursor="Terug">
          Concept door Sasha P. <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
        </a>
      )}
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
      setHidden(scrollY > last && scrollY > 300) // hide while scrolling down, show on the way up
      last = scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header fixed inset-x-0 top-0 z-40 transition duration-500 ${hidden && !open ? '-translate-y-full' : ''} ${solid || open ? 'bg-ink/85 backdrop-blur-md' : ''}`}>
      <nav className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 lg:px-10">
        <ul className="hidden gap-8 md:flex">
          {nav.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} className="nav-link">{l.label}</a></li>
          ))}
        </ul>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="justify-self-start text-cream md:hidden">
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>

        <a href="#home" className="font-display text-3xl font-semibold uppercase tracking-[0.18em] text-cream">{shop.name}</a>

        <div className="justify-self-end">
          <a href="#boeken" className="btn-line hidden sm:inline-flex" data-cursor="Boek">Boek nu</a>
        </div>
      </nav>

      <div className={`mobile-menu md:hidden ${open ? 'open' : ''}`}>
        <ul className="px-6 pb-8 pt-2">
          {nav.map((l, i) => (
            <li key={l.id} style={{ '--i': i }}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block border-b border-rule py-4 font-display text-3xl uppercase text-cream">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function Hero() {
  const ref = useRef(null)

  // One animation loop drives every layer: the photo drifts slower than the page (scroll
  // parallax) and leans against the cursor (mouse parallax); text and badge move at their
  // own speeds, so the hero feels deep. All values go to CSS variables on the section.
  useEffect(() => {
    const el = ref.current
    if (reducedMotion()) return
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }
    let raf = 0, sy = -1
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1 // -1 … 1
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    const onLeave = () => { target.x = 0; target.y = 0 }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const y = Math.min(scrollY, innerHeight * 1.2) // past the hero nothing changes
      const dx = target.x - cur.x, dy = target.y - cur.y
      if (y === sy && Math.abs(dx) < 0.0005 && Math.abs(dy) < 0.0005) return
      cur.x += dx * 0.06
      cur.y += dy * 0.06
      sy = y
      el.style.setProperty('--px', cur.x.toFixed(4))
      el.style.setProperty('--py', cur.y.toFixed(4))
      el.style.setProperty('--sy', `${y.toFixed(1)}px`)
      el.style.setProperty('--sp', (y / innerHeight).toFixed(4)) // 0 at top, 1 one screen down
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section id="home" ref={ref} className="hero relative flex min-h-[100svh] items-end overflow-hidden">
      {/* photo: Mustafa Sheikhmouss on Unsplash (free Unsplash License) */}
      <div className="hero-photo absolute inset-0" aria-hidden="true">
        <img src="/projecten/barber/hero.jpg" srcSet="/projecten/barber/hero-mobile.jpg 900w, /projecten/barber/hero.jpg 1920w" sizes="100vw"
          alt="" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
      </div>
      <div className="hero-spot pointer-events-none absolute inset-0" />
      <div className="hero-shade pointer-events-none absolute inset-0" />
      <div className="grain pointer-events-none absolute inset-0" />

      <div className="hero-content relative mx-auto w-full max-w-7xl px-6 pb-20 pt-36 lg:px-10 lg:pb-28">
        <p className="hero-fade mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-brass" style={{ '--d': '.2s' }}>
          <span className="h-px w-10 bg-brass" /> Barbershop · Barneveld · sinds {shop.since}
        </p>

        <h1 className="font-display text-[clamp(3.4rem,11vw,9.5rem)] font-semibold uppercase leading-[0.88] tracking-tight text-cream">
          <span className="block"><SplitText text="Scherp" delay={0.25} /></span>
          <span className="block"><SplitText text="gesneden." delay={0.45} /></span>
        </h1>
        <p className="hero-fade mt-2 font-serif text-[clamp(1.8rem,4.4vw,3.6rem)] italic leading-none text-brass" style={{ '--d': '.95s' }}>
          strak afgewerkt
        </p>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade max-w-md text-base leading-relaxed text-smoke" style={{ '--d': '1.1s' }}>
            Klassiek vakmanschap met een moderne twist. Loop binnen voor een knipbeurt, een strakke fade of een ouderwetse hot towel shave.
          </p>
          <div className="hero-fade flex flex-wrap gap-4" style={{ '--d': '1.25s' }}>
            <Magnetic><a href="#diensten" className="btn-solid" data-cursor="Prijzen">Bekijk prijzen</a></Magnetic>
            <Magnetic><a href="#boeken" className="btn-line" data-cursor="Boek">Boek een afspraak</a></Magnetic>
          </div>
        </div>
      </div>

      {/* spinning badge (its own parallax layer) */}
      <div className="hero-badge absolute right-6 top-28 hidden lg:right-10 lg:top-32 lg:block">
        <div className="hero-fade relative h-36 w-36" style={{ '--d': '1.4s' }}>
          <svg viewBox="0 0 100 100" className="spin absolute inset-0 h-full w-full text-cream/70">
            <defs><path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text fontSize="8.6" letterSpacing="3.2" fill="currentColor" className="font-display uppercase">
              <textPath href="#circle">Scherp barbers • sinds {shop.since} • </textPath>
            </text>
          </svg>
          <Icon name="scissors" className="absolute inset-0 m-auto h-9 w-9 text-brass" />
        </div>
      </div>

      <a href="#diensten" className="scroll-cue hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:flex" style={{ '--d': '1.6s' }} aria-label="Scroll naar beneden">
        <span />
      </a>
      <p className="hero-fade pointer-events-none absolute bottom-8 right-6 hidden text-[11px] uppercase tracking-[0.3em] text-smoke/70 md:block lg:right-10" style={{ '--d': '1.6s' }}>
        Scroll
      </p>
    </section>
  )
}

/* ---------- marquee ---------- */

function Marquee() {
  const words = ['Knippen', 'Skin fade', 'Baard', 'Hot towel shave', 'Styling', 'Kids']
  const row = (outline) => (
    <div className={`marquee-track ${outline ? 'reverse' : ''}`}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {words.map((w) => (
            <span key={w} className={`flex items-center font-display text-5xl font-semibold uppercase sm:text-7xl ${outline ? 'text-outline' : 'text-cream'}`}>
              {w}<Icon name="scissors" className="mx-8 h-7 w-7 text-brass" />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <div className="marquee border-y border-rule py-8">
      {row(false)}
      <div className="mt-4">{row(true)}</div>
    </div>
  )
}

/* ---------- values ---------- */

function Values() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <div className="grid gap-14 md:grid-cols-3 md:gap-10">
        {values.map((v, i) => (
          <article key={v.title} data-reveal="up" style={{ '--delay': `${i * 0.12}s` }} className="value group">
            <span className="font-serif text-2xl italic text-brass">0{i + 1}</span>
            <h3 className="mt-4 font-display text-4xl font-semibold uppercase text-cream">{v.title}</h3>
            <span className="value-line mt-5 block h-px bg-brass" />
            <p className="mt-5 leading-relaxed text-smoke">{v.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- services ---------- */

function Services() {
  return (
    <section id="diensten" className="relative border-t border-rule bg-coal">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionTitle kicker="Diensten & prijzen" title="Wat we" accent="doen" />
        <ul className="mt-16 grid gap-x-16 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.name} data-reveal={i % 2 ? 'right' : 'left'} style={{ '--delay': `${Math.floor(i / 2) * 0.1}s` }}>
              <div className="service">
                <div className="flex items-baseline gap-4">
                  <h3 className="font-display text-2xl font-medium uppercase text-cream sm:text-3xl">{s.name}</h3>
                  <span className="leader" />
                  <span className="service-price font-display text-2xl text-brass sm:text-3xl">€{s.price}</span>
                </div>
                <div className="mt-2 flex justify-between gap-6 text-sm text-smoke">
                  <p>{s.text}</p>
                  <span className="flex shrink-0 items-center gap-1.5"><Icon name="clock" className="h-4 w-4" />{s.time}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- about + stats ---------- */

function About() {
  return (
    <section id="over" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
      <p data-reveal="up" className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-brass">
        <span className="h-px w-10 bg-brass" /> Over ons
      </p>
      <ScrollWords text={about} className="max-w-5xl font-display text-[clamp(1.9rem,4.2vw,3.6rem)] font-medium uppercase leading-[1.08]" />

      <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden border border-rule bg-rule lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} data-reveal="scale" style={{ '--delay': `${i * 0.1}s` }} className="bg-ink p-8 lg:p-10">
            <div className="font-display text-6xl font-semibold text-cream lg:text-7xl"><CountUp value={s.value} suffix={s.suffix} /></div>
            <div className="mt-3 text-sm uppercase tracking-[0.2em] text-smoke">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- gallery ---------- */

function Gallery() {
  // 3D tilt + moving shine, driven by CSS variables
  const tilt = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`)
    el.style.setProperty('--px', `${x * 100}%`)
    el.style.setProperty('--py', `${y * 100}%`)
  }
  const reset = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return (
    <section className="border-t border-rule bg-coal">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <div className="text-center">
          <SectionTitle kicker="Waarom wij?" title="Liefde voor het" accent="ambacht" center />
          <p data-reveal="up" className="mx-auto mt-6 max-w-lg text-smoke">Vier dingen waar we elke dag ons best voor doen — van de eerste knip tot de laatste lijn.</p>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <div key={g.title} data-reveal="clip" style={{ '--delay': `${i * 0.12}s` }}>
              <div className="clip-inner">
              <div className="tile" onPointerMove={tilt} onPointerLeave={reset} data-cursor="Bekijk">
                <span className="tile-num font-serif italic">0{i + 1}</span>
                <Icon name={g.icon} strokeWidth={0.8} className="tile-icon h-28 w-28 text-brass" />
                <div className="tile-text">
                  <h3 className="font-display text-2xl font-semibold uppercase text-cream">{g.title}</h3>
                  <p className="mt-1 text-sm text-smoke">{g.text}</p>
                </div>
                <span className="tile-shine" />
              </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- opening hours ---------- */

function Visit() {
  const now = new Date()
  const today = (now.getDay() + 6) % 7 // Monday = 0
  const hour = now.getHours() + now.getMinutes() / 60
  const t = hours[today].open
  const isOpen = !!t && hour >= t[0] && hour < t[1]

  return (
    <section id="contact" className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-2 lg:px-10 lg:py-36">
      <div>
        <SectionTitle kicker="Kom langs" title="Open" accent="huis" />
        <div data-reveal="up" className="mt-8 inline-flex items-center gap-3 border border-rule px-4 py-2 text-sm uppercase tracking-[0.2em]">
          <span className={`live-dot ${isOpen ? 'open' : ''}`} />
          <span className={isOpen ? 'text-cream' : 'text-smoke'}>{isOpen ? `Nu open · tot ${t[1]}:00` : 'Nu gesloten'}</span>
        </div>
        <ul data-reveal="up" className="mt-10 space-y-4 text-smoke">
          <li className="flex items-center gap-4"><Icon name="pin" className="h-5 w-5 text-brass" />{shop.street}, {shop.city}</li>
          <li className="flex items-center gap-4"><Icon name="phone" className="h-5 w-5 text-brass" />{shop.phone}</li>
          <li className="flex items-center gap-4"><Icon name="camera" className="h-5 w-5 text-brass" />{shop.instagram}</li>
        </ul>
      </div>

      <ul className="self-end border-t border-rule">
        {hours.map((h, i) => (
          <li key={h.day} data-reveal="right" style={{ '--delay': `${i * 0.06}s` }}
            className={`flex items-center justify-between border-b border-rule py-4 ${i === today ? 'today' : ''}`}>
            <span className="flex items-center gap-3 font-display text-xl uppercase">
              {i === today && <span className="h-1.5 w-1.5 rounded-full bg-brass" />}
              {h.day}
            </span>
            <span className={h.open ? 'text-cream' : 'text-smoke/60'}>{h.open ? `${h.open[0]}:00 – ${h.open[1]}:00` : 'Gesloten'}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- booking (demo form) ---------- */

function Booking() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }
  return (
    <section id="boeken" className="booking relative overflow-hidden border-t border-rule">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
        <h2 className="font-display text-[clamp(3rem,9vw,8rem)] font-semibold uppercase leading-[0.9] text-cream">
          <span data-reveal="up" className="block">Klaar voor een</span>
          <span data-reveal="up" style={{ '--delay': '.12s' }} className="block font-serif font-normal normal-case italic text-brass">frisse look?</span>
        </h2>

        <form onSubmit={submit} data-reveal="up" style={{ '--delay': '.2s' }} className="mt-16 grid gap-6 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
          <label className="field">
            <span>Naam</span>
            <input required name="naam" maxLength={60} autoComplete="name" placeholder="Je naam" />
          </label>
          <label className="field">
            <span>Behandeling</span>
            <select name="dienst" defaultValue={services[0].name}>
              {services.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Datum</span>
            <input required type="date" name="datum" min={new Date().toISOString().slice(0, 10)} />
          </label>
          <Magnetic strength={0.25}>
            <button className="btn-round" data-cursor="Boek!">Boek <Icon name="arrow" className="h-5 w-5" /></button>
          </Magnetic>
        </form>
        <p role="status" className={`toast ${sent ? 'show' : ''}`}>
          <Icon name="check" className="h-4 w-4 text-brass" /> Dit is een demo — er is niets verstuurd. Maar zo zou je afspraak geboekt worden.
        </p>
      </div>
    </section>
  )
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 text-sm text-smoke md:flex-row md:items-center md:justify-between lg:px-10">
        <span className="font-display text-2xl font-semibold uppercase tracking-[0.18em] text-cream">{shop.name}</span>
        <p className="max-w-md md:text-center">
          Conceptwebsite — {shop.name} is geen bestaand bedrijf. Ontwerp & code door{' '}
          <a href="/" className="text-cream underline decoration-brass underline-offset-4 hover:text-brass">Sasha Parchevskyi</a>.
          <span className="mt-1 block text-xs text-smoke/70">
            Foto: <a href="https://unsplash.com/photos/barber-chairs-in-modern-salon-k79pEH5HB84" target="_blank" rel="noopener noreferrer" className="hover:text-cream">Mustafa Sheikhmouss / Unsplash</a>
          </span>
        </p>
        <a href="#home" className="nav-link self-start md:self-auto">Terug naar boven ↑</a>
      </div>
    </footer>
  )
}

function SectionTitle({ kicker, title, accent, center }) {
  return (
    <div>
      <p data-reveal="up" className={`mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-brass ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-10 bg-brass" /> {kicker}
      </p>
      <h2 data-reveal="up" style={{ '--delay': '.08s' }} className="font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold uppercase leading-[0.9] text-cream">
        {title} <span className="font-serif font-normal normal-case italic text-brass">{accent}</span>
      </h2>
    </div>
  )
}
