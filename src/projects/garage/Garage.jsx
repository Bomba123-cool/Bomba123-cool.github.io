import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './icons'
import Plate from './Plate'
import Booking from './Booking'
import BeforeAfter from './BeforeAfter'
import { Cursor, CountUp, Intro, Magnetic, inPreview, reducedMotion, ScrollWords, SplitText, useReveal, useScrollSkew } from '../shared/effects'
import { IMG, brands, credits, faq, hours, nav, packages, services, site, sizes, stats, steps, trust } from './data'
import { firstFree, plateOk, prefill } from './planning'

export default function Garage() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useReveal()
  useScrollSkew()

  return (
    <div className={ready ? 'is-ready' : ''}>
      <Intro storageKey="sgc-intro" onDone={done} duration={1500}>
        <div className="text-center text-cream">
          <div className="display text-[clamp(3.2rem,11vw,7.5rem)]">
            <span className="block"><SplitText text="Style" step={0.05} /></span>
            <span className="block"><SplitText text="Garage" delay={0.12} step={0.05} /></span>
          </div>
          <div className="intro-sub display-wide mt-5 text-sm sm:text-lg">Customs</div>
        </div>
      </Intro>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Brands />
        <Services />
        <Detailing />
        <Packages />
        <Process />
        <Workshop />
        <Booking />
        <Faq />
        <Contact />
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

function Logo({ light = false }) {
  return (
    <a href="#home" className="block leading-none" aria-label={`${site.name} ${site.sub} — naar boven`}>
      <span className={`display block text-[19px] ${light ? 'text-cream' : ''}`}>{site.name}</span>
      <span className={`display-wide mt-1 block text-[8.5px] ${light ? 'text-cream/60' : 'text-steel'}`}>{site.sub}</span>
    </a>
  )
}

function Header() {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      setSolid(scrollY > 30)
      setHidden(scrollY > last && scrollY > 400) // hide while scrolling down, back on the way up
      last = scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-40 ${solid || open ? 'solid' : ''} ${hidden && !open ? 'hide' : ''}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <Logo />
        <nav className="hidden xl:block" aria-label="Hoofdmenu">
          <ul className="flex items-center gap-1">
            {nav.map((l) => <li key={l.id}><a href={`#${l.id}`} className="nav-link">{l.label}</a></li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden items-center gap-2 text-sm font-medium lg:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white ring-1 ring-ink/10"><Icon name="phone" className="h-4 w-4" /></span>
            {site.phone}
          </a>
          <a href="#afspraak" className="btn hidden !px-5 !py-2.5 sm:inline-flex">Afspraak maken</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white xl:hidden">
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className={`mobile-menu xl:hidden ${open ? 'open' : ''}`}>
        <div>
          <ul className="mx-auto max-w-7xl px-6 pb-6">
            {[...nav, { id: 'afspraak', label: 'Afspraak maken' }].map((l, i) => (
              <li key={l.id} style={{ '--i': i }}>
                <a href={`#${l.id}`} onClick={() => setOpen(false)} className="display flex items-center justify-between border-b border-line py-4 text-2xl">
                  {l.label} <Icon name="arrow" className="h-5 w-5 text-volt" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function useHeroParallax(ref) {
  // one loop: the photo drifts with the scroll and leans away from the cursor, the chip leans
  // towards it, the outlined word behind moves slowest. Values go to CSS variables.
  useEffect(() => {
    const el = ref.current
    if (reducedMotion()) return
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }
    let raf = 0, sy = -1
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1
    }
    const onLeave = () => { target.x = 0; target.y = 0 }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const y = Math.min(scrollY, innerHeight * 1.3)
      const dx = target.x - cur.x, dy = target.y - cur.y
      if (y === sy && Math.abs(dx) < 0.0005 && Math.abs(dy) < 0.0005) return
      cur.x += dx * 0.06
      cur.y += dy * 0.06
      sy = y
      el.style.setProperty('--px', cur.x.toFixed(4))
      el.style.setProperty('--py', cur.y.toFixed(4))
      el.style.setProperty('--sy', `${y.toFixed(1)}px`)
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave) }
  }, [ref])
}

function Hero() {
  const ref = useRef(null)
  useHeroParallax(ref)
  const [free] = useState(firstFree)
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10)

  return (
    <section id="home" ref={ref} className="hero relative overflow-hidden pb-16 pt-28 lg:pb-20 lg:pt-32">
      <div className="hero-bgword display text-outline-ink pointer-events-none absolute -left-[2vw] top-[16vh] whitespace-nowrap text-[24vw] select-none" aria-hidden="true">Customs</div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
        <div className="hero-content relative z-10 lg:col-span-6">
          <p className="kicker hero-fade !tracking-[0.2em] sm:!tracking-[0.28em]" style={{ '--d': '.2s' }}>Onderhoud · Reparatie · Customs</p>
          <h1 className="display mt-6 text-[clamp(2.2rem,9vw,5rem)] lg:text-[clamp(2.6rem,4.2vw,4rem)]">
            <span className="block"><SplitText text="Rijd beter." delay={0.25} /></span>
            <span className="block text-volt"><SplitText text="Rijd in stijl." delay={0.55} /></span>
          </h1>
          <p className="hero-fade mt-6 max-w-lg text-base leading-relaxed text-steel sm:mt-7 sm:text-lg" style={{ '--d': '.9s' }}>
            Onderhoud, APK, reparatie en detailing onder één dak. Eerlijk advies, vaste prijzen en monteurs die van auto's houden.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-3" style={{ '--d': '1.05s' }}>
            <Magnetic><a href="#afspraak" className="btn" data-cursor="Plannen">Plan je afspraak <Icon name="arrow" className="h-4 w-4" /></a></Magnetic>
            <a href="#diensten" className="btn-ghost !px-4 sm:!px-6">Bekijk diensten</a>
          </div>
          <Trust className="hidden lg:grid" />
        </div>

        <div className="relative lg:col-span-6">
          <div className="hero-card relative h-[64svh] max-h-[860px] min-h-[420px] overflow-hidden rounded-[32px] bg-ink lg:h-[calc(100svh-9rem)]">
            {/* photo: Andy on Unsplash (free Unsplash License) */}
            <div className="hero-photo absolute inset-0" aria-hidden="true">
              <img src={`${IMG}hero.jpg`} srcSet={`${IMG}hero-mobile.jpg 760w, ${IMG}hero.jpg 1400w`} sizes="(min-width: 1024px) 45vw, 100vw"
                alt="" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-[50%_60%]" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10" />
            <div className="hero-light pointer-events-none absolute inset-0 z-[2]" />
            <div className="shutter" aria-hidden="true" />
            <div className="shutter-box" aria-hidden="true" />
            <div className="absolute inset-x-5 bottom-5 z-[1] flex items-end justify-between gap-4 text-white">
              <p className="display text-[clamp(1.1rem,2vw,1.5rem)] leading-tight">Elke auto<br />verdient aandacht.</p>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur">APK vanaf €39</span>
            </div>
          </div>

          {free && (
            <div className="hero-chip absolute -left-5 top-10 z-10 hidden rounded-2xl bg-white p-4 pr-6 shadow-[0_20px_50px_-20px_rgb(13_14_16/.45)] sm:block lg:-left-10">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-steel">
                <span className="live-dot h-2 w-2 rounded-full bg-emerald-500" /> Eerste vrije plek
              </p>
              <p className="display mt-2 text-xl not-italic">{free.day.key === tomorrow ? 'Morgen' : `${free.day.weekday} ${free.day.day} ${free.day.month}`}, {free.time}</p>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:hidden"><Trust className="grid" /></div>
      <QuickBook />
    </section>
  )
}

function Trust({ className = '' }) {
  return (
    <ul className={`hero-fade mt-10 grid-cols-2 gap-5 sm:grid-cols-4 lg:mt-12 lg:grid-cols-2 ${className}`} style={{ '--d': '1.2s' }}>
      {trust.map((t) => (
        <li key={t.title} className="flex items-center gap-3 text-[13px] leading-tight">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-volt ring-1 ring-ink/5"><Icon name={t.icon} className="h-5 w-5" /></span>
          <span><b className="block font-semibold">{t.title}</b><span className="text-steel">{t.sub}</span></span>
        </li>
      ))}
    </ul>
  )
}

// the booking bar under the hero: plate + service, then on to the full planner
function QuickBook() {
  const [plate, setPlate] = useState('')
  const [service, setService] = useState('')
  const submit = (e) => {
    e.preventDefault()
    prefill({ plate, service })
  }
  return (
    <div className="hero-fade relative z-10 mx-auto mt-10 max-w-7xl px-6 lg:mt-12 lg:px-10" style={{ '--d': '1.4s' }}>
      <form onSubmit={submit} className="grid items-center gap-4 rounded-[24px] bg-card p-4 shadow-[0_30px_60px_-40px_rgb(13_14_16/.5)] ring-1 ring-ink/5 md:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_auto] lg:gap-5 lg:p-5">
        <div className="flex items-center gap-4 lg:pr-4">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white"><Icon name="calendar" className="h-5 w-5" /></span>
          <span className="leading-tight"><b className="display block text-base not-italic">Snel een afspraak</b><span className="text-sm text-steel">Kenteken + dienst, klaar.</span></span>
        </div>
        <Plate value={plate} onChange={setPlate} id="kenteken-snel" />
        <label className="field !py-0 h-12">
          <Icon name="wrench" className="h-5 w-5 shrink-0 text-steel" />
          <select value={service} onChange={(e) => setService(e.target.value)} aria-label="Dienst" className="h-full cursor-pointer">
            <option value="">Kies een dienst</option>
            {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          </select>
        </label>
        <button type="submit" className="btn h-12" data-cursor={plateOk(plate) ? 'Verder' : ''}>Plan afspraak <Icon name="arrow" className="h-4 w-4" /></button>
      </form>
    </div>
  )
}

/* ---------- brands marquee ---------- */

function Brands() {
  return (
    <div className="border-y border-line bg-card py-7">
      <p className="mx-auto mb-5 max-w-7xl px-6 text-xs font-semibold uppercase tracking-[0.25em] text-steel lg:px-10">Onderdelen van merken die we vertrouwen</p>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {brands.map((b, i) => (
                <span key={b} className={`display flex items-center text-3xl sm:text-4xl ${i % 2 ? 'text-outline text-ink/60' : 'text-ink/80'}`}>
                  {b}<span className="mx-8 h-6 w-1.5 -skew-x-[20deg] bg-volt sm:mx-10" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- services ---------- */

function SectionHead({ kicker, title, accent, text, children, light = false }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <div className="max-w-2xl">
        <p className={`kicker ${light ? '!text-volt-2' : ''}`} data-reveal="up">{kicker}</p>
        <h2 className="display mt-5 text-[clamp(2.1rem,7.6vw,4.2rem)] lg:text-[clamp(2.6rem,4.6vw,4.2rem)]" data-reveal="up" style={{ '--delay': '.08s' }}>
          {title} <span className={light ? 'text-volt-2' : 'text-volt'}>{accent}</span>
        </h2>
      </div>
      {(text || children) && (
        <div className="max-w-sm" data-reveal="up" style={{ '--delay': '.16s' }}>
          {text && <p className={light ? 'text-cream/60' : 'text-steel'}>{text}</p>}
          {children}
        </div>
      )}
    </div>
  )
}

function Services() {
  return (
    <section id="diensten" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead kicker="Wat we doen" title="Complete" accent="autoservice"
          text="Van een snelle bandenwissel tot een complete restauratie: je auto is bij ons in goede handen." />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.id} className="service relative flex flex-col overflow-hidden rounded-[24px] bg-card ring-1 ring-ink/5" data-reveal="up" style={{ '--delay': `${(i % 3) * 0.08}s` }}>
              <div className="service-img relative aspect-[16/10] overflow-hidden bg-ink">
                <img src={`${IMG}${s.img}`} alt={s.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white/90 text-ink backdrop-blur"><Icon name={s.icon} className="h-5 w-5" /></span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{s.text}</p>
                <ul className="mb-6 mt-5 space-y-2 text-sm">
                  {s.list.map((l) => <li key={l} className="flex items-center gap-2.5"><Icon name="check" className="h-4 w-4 text-volt" strokeWidth={2.2} /> {l}</li>)}
                </ul>
                <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
                  <span className="text-sm text-steel">vanaf <b className="display text-lg not-italic text-ink">€{s.price}</b></span>
                  <button type="button" onClick={() => prefill({ service: s.id })} className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-volt" data-cursor="Plan">
                    Plannen <Icon name="arrow" className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <span className="service-bar absolute inset-x-0 top-0 h-1 bg-volt" />
            </article>
          ))}

          <article className="relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-ink p-7 text-cream" data-reveal="up" style={{ '--delay': '.16s' }}>
            <div className="display text-outline pointer-events-none absolute -right-6 -top-4 text-[7rem] text-cream/15" aria-hidden="true">Custom</div>
            <div className="relative">
              <p className="kicker !text-volt-2">Op aanvraag</p>
              <h3 className="display mt-5 text-3xl">Customs</h3>
              <p className="mt-4 text-sm leading-relaxed text-cream/65">Jouw auto, jouw stijl. Velgen, wraps, verlagen, uitlaat of een complete make-over — we denken mee vanaf de eerste schets.</p>
              <ul className="mt-6 flex flex-wrap gap-2 text-xs">
                {['Velgen', 'Wraps', 'Verlagen', 'Uitlaat', 'Interieur', 'Chiptuning'].map((t) => <li key={t} className="rounded-full border border-cream/20 px-3 py-1.5">{t}</li>)}
              </ul>
            </div>
            <button type="button" onClick={() => prefill({ service: 'customs' })} className="btn-light relative mt-10 self-start">Vertel je plan <Icon name="arrow" className="h-4 w-4" /></button>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- detailing: before / after ---------- */

function Detailing() {
  return (
    <section id="detailing" className="relative overflow-hidden bg-ink py-24 text-cream lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-6 lg:order-2">
          <p className="kicker !text-volt-2" data-reveal="up">Echte resultaten</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,9vw,4.4rem)] lg:text-[clamp(2.6rem,5vw,4.4rem)]" data-reveal="up" style={{ '--delay': '.08s' }}>
            Detailing<br />die je <span className="text-outline text-cream">ziet.</span>
          </h2>
          <p className="mt-6 max-w-md text-cream/65" data-reveal="up" style={{ '--delay': '.16s' }}>
            Doffe koplampen, fijne krasjes, vaal geworden lak: we polijsten, beschermen en maken je auto weer zoals hij uit de showroom kwam. Schuif maar.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal="up" style={{ '--delay': '.24s' }}>
            {['Koplampen helder maken', 'Krasjes uit de lak', 'Keramische coating', 'Interieur als nieuw'].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm"><span className="grid h-6 w-6 place-items-center rounded-full bg-volt"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} /></span>{t}</li>
            ))}
          </ul>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-cream/10 pt-8" data-reveal="up" style={{ '--delay': '.32s' }}>
            {[['3', 'lagen coating'], ['9H', 'hardheid'], ['2 jr', 'bescherming']].map(([v, l]) => (
              <div key={l}><p className="display text-3xl not-italic">{v}</p><p className="mt-1 text-xs text-cream/50">{l}</p></div>
            ))}
          </div>
          <button type="button" onClick={() => prefill({ service: 'detailing' })} className="btn-light mt-10" data-reveal="up" style={{ '--delay': '.4s' }}>
            Plan detailing <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
        <div className="lg:col-span-6 lg:order-1" data-reveal="left">
          <BeforeAfter src={`${IMG}koplamp.jpg`} alt="Koplamp van een donkerblauwe auto na het polijsten" />
        </div>
      </div>
    </section>
  )
}

/* ---------- packages with a size toggle ---------- */

// digits roll like a counter when the price changes
function Roll({ value }) {
  const digits = String(value).padStart(3, ' ').split('')
  return (
    <span className="inline-flex" aria-label={`€${value}`}>
      {digits.map((d, i) => d === ' ' ? null : (
        <span key={i} className="roll" style={{ '--rd': `${i * 0.07}s` }} aria-hidden="true">
          <span style={{ transform: `translateY(-${+d}em)` }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  )
}

function Packages() {
  const [size, setSize] = useState('klein')
  const idx = sizes.findIndex((s) => s.id === size)
  return (
    <section id="pakketten" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead kicker="Onderhoudspakketten" title="Meer waarde." accent="Minder gedoe."
          text="Vaste prijzen per pakket. Kies het formaat van je auto en je ziet direct wat je betaalt.">
          <div className="relative mt-6 grid grid-cols-3 rounded-full bg-white p-1 ring-1 ring-ink/10" role="group" aria-label="Formaat auto">
            <span className="seg-pill absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-ink" style={{ transform: `translateX(${idx * 100}%)` }} />
            {sizes.map((s) => (
              <button key={s.id} type="button" onClick={() => setSize(s.id)} aria-pressed={size === s.id}
                className={`relative z-10 rounded-full px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${size === s.id ? 'text-white' : 'text-ink/60 hover:text-ink'}`}>
                {s.label}
              </button>
            ))}
          </div>
        </SectionHead>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {packages.map((p, i) => (
            <article key={p.name} className={`package relative flex flex-col rounded-[24px] p-7 ${p.popular ? 'bg-white ring-2 ring-volt' : 'bg-card ring-1 ring-ink/5'}`} data-reveal="up" style={{ '--delay': `${i * 0.08}s` }}>
              {p.popular && <span className="absolute -top-3 right-6 rounded-full bg-volt px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Meest gekozen</span>}
              <h3 className="display text-lg">{p.name}</h3>
              <p className="display mt-5 flex items-start text-6xl not-italic">
                <span className="mr-1 mt-1 text-2xl">€</span><Roll value={p.price[size]} />
              </p>
              <p className="mt-2 text-xs text-steel">incl. btw · {sizes[idx].label.toLowerCase()}</p>
              <ul className="mb-8 mt-7 space-y-3 border-t border-line pt-6 text-sm">
                {p.list.map((l) => <li key={l} className="flex items-start gap-2.5"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-volt" strokeWidth={2.2} /> {l}</li>)}
              </ul>
              <button type="button" onClick={() => prefill({ service: 'onderhoud' })} className={`${p.popular ? 'btn' : 'btn-ghost'} mt-auto w-full`}>
                Kies {p.name} <Icon name="arrow" className="h-4 w-4" />
              </button>
            </article>
          ))}

          {/* photo: mostafa jamei on Unsplash */}
          <article className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] bg-ink p-7 text-cream lg:col-span-3 xl:col-span-1" data-reveal="up" style={{ '--delay': '.24s' }}>
            <img src={`${IMG}garage-nacht.jpg`} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <div className="relative">
              <h3 className="display text-2xl">Houd je auto<br />in topvorm</h3>
              <ul className="mt-5 space-y-2 text-sm text-cream/80">
                {['Onderdelen van topkwaliteit', 'Volgens fabrieksvoorschrift', 'Eerlijke, vaste prijzen'].map((l) => <li key={l} className="flex items-center gap-2.5"><Icon name="check" className="h-4 w-4 text-volt-2" strokeWidth={2.2} /> {l}</li>)}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- process: the car drives along the steps ---------- */

function Process() {
  const ref = useRef(null)
  const track = useRef(null)
  const items = useRef([])

  useEffect(() => {
    const sec = ref.current, tr = track.current
    const wide = matchMedia('(min-width: 1024px)')
    if (reducedMotion()) {
      sec.style.setProperty('--p', 1)
      items.current.forEach((el) => el.classList.add('on'))
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const vh = innerHeight, r = tr.getBoundingClientRect()
      // wide: a horizontal line — progress over 55% of a screen of scrolling
      // narrow: a vertical line — the car stays level with the middle of the screen
      const p = wide.matches
        ? (vh * 0.85 - r.top) / (vh * 0.55)
        : (vh * 0.55 - r.top) / r.height
      const c = Math.min(1, Math.max(0, p))
      sec.style.setProperty('--p', c.toFixed(4))
      items.current.forEach((el, i) => el.classList.toggle('on', c >= i / (steps.length - 1) - 0.02))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="werkwijze" ref={ref} className="process border-y border-line bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead kicker="Zo werken we" title="Simpel. Eerlijk." accent="Zonder stress." />

        <div className="relative mt-16 lg:mt-24">
          {/* the road: horizontal on wide screens, vertical on phones */}
          <div ref={track} className="absolute bottom-7 left-7 top-7 w-0.5 bg-ink/10 lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-7 lg:h-0.5 lg:w-auto">
            <div className="track-fill absolute inset-0 bg-volt" />
            <div className="track-car absolute z-10 -translate-x-1/2 -translate-y-1/2 lg:top-0 lg:-translate-y-[calc(100%+6px)]">
              <svg viewBox="0 0 64 28" className="h-9 w-[5.2rem] rotate-90 text-ink lg:rotate-0" aria-hidden="true">
                <path d="M3 20v-4.5c0-1.4 1-2.5 2.3-2.8l9.7-1.9 7.4-5.6c1-.8 2.3-1.2 3.6-1.2h15c1.5 0 2.9.6 4 1.6l5.5 5.1 7 1.3c1.6.3 2.8 1.7 2.8 3.4V20c0 1-.8 1.8-1.8 1.8H4.8C3.8 21.8 3 21 3 20z" fill="currentColor" />
                <path d="M23 11l5.5-4.2h9.3V11zM41 11V6.8h3l4.6 4.2z" fill="#eeeeeb" />
                <g className="wheel"><circle cx="16" cy="22" r="5.2" fill="#0d0e10" stroke="#eeeeeb" strokeWidth="1.6" /><path d="M16 17.6v8.8M11.6 22h8.8" stroke="#eeeeeb" strokeWidth="1.2" /></g>
                <g className="wheel"><circle cx="49" cy="22" r="5.2" fill="#0d0e10" stroke="#eeeeeb" strokeWidth="1.6" /><path d="M49 17.6v8.8M44.6 22h8.8" stroke="#eeeeeb" strokeWidth="1.2" /></g>
                <rect x="58" y="14.5" width="4" height="2.2" rx="1" fill="#2f54ff" />
              </svg>
            </div>
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-0">
            {steps.map((s, i) => (
              <li key={s.title} ref={(el) => (items.current[i] = el)} className="step flex gap-6 lg:flex-col lg:items-center lg:px-6 lg:text-center">
                <span className="step-dot relative z-[1] grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-ink/10 bg-card text-ink">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <div className="pt-2 lg:pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-volt">Stap {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="display mt-2 text-xl">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-steel">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- workshop / about ---------- */

function Workshop() {
  const photo = useRef(null)
  useEffect(() => {
    const el = photo.current
    if (reducedMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight // -1 … 1 around the middle
      el.style.setProperty('--inner', `${(c * -50).toFixed(1)}px`)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="over" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7" data-reveal="clip">
          <div ref={photo} className="clip-inner inner-par relative h-[52vh] min-h-[340px] overflow-hidden rounded-[28px] bg-ink lg:h-[68vh]">
            {/* photo: Dextar Studio on Unsplash */}
            <img src={`${IMG}werkplaats.jpg`} alt="Een monteur werkt aan een auto in een lichte, opgeruimde werkplaats" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold backdrop-blur">Onze werkplaats · 6 brugplaatsen</span>
          </div>
        </div>
        <div className="lg:col-span-5">
          <p className="kicker" data-reveal="up">Over ons</p>
          <h2 className="display mt-5 text-[clamp(2.1rem,8.5vw,4rem)] lg:text-[clamp(2.4rem,3.4vw,3.4rem)]" data-reveal="up" style={{ '--delay': '.08s' }}>
            Geen gedoe.<br /><span className="text-volt">Gewoon goed.</span>
          </h2>
          <ScrollWords className="mt-8 text-xl leading-relaxed" text="We zijn een team van monteurs en liefhebbers. We leggen uit wat we doen, doen alleen wat nodig is en geven je auto terug alsof hij van onszelf is." />
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((s, i) => (
              <div key={s.label} data-reveal="up" style={{ '--delay': `${i * 0.08}s` }}>
                <p className="display text-4xl not-italic"><CountUp value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 text-xs leading-snug text-steel">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- faq ---------- */

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="border-y border-line bg-card py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="kicker" data-reveal="up">Veelgestelde vragen</p>
          <h2 className="display mt-5 text-[clamp(2.1rem,8vw,3.6rem)] lg:text-[clamp(2.2rem,3.1vw,2.9rem)]" data-reveal="up" style={{ '--delay': '.08s' }}>
            Vragen?<br /><span className="text-volt">Antwoorden.</span>
          </h2>
          <p className="mt-6 text-steel" data-reveal="up" style={{ '--delay': '.16s' }}>Staat je vraag er niet bij? Bel ons gerust, we helpen je graag verder.</p>
          <a href="#contact" className="btn-ghost mt-8" data-reveal="up" style={{ '--delay': '.24s' }}><Icon name="phone" className="h-4 w-4" /> {site.phone}</a>
        </div>
        <div className="lg:col-span-7">
          {faq.map((f, i) => (
            <div key={f.q} data-reveal="up" style={{ '--delay': `${i * 0.05}s` }}>
              <div className={`faq border-b border-line ${open === i ? 'open' : ''}`}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="text-lg font-semibold">{f.q}</span>
                  <span className="faq-icon grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-ink/10"><Icon name="plus" className="h-4 w-4" /></span>
                </button>
                <div className="faq-a"><div><p className="max-w-2xl pb-6 leading-relaxed text-steel">{f.a}</p></div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- contact + map ---------- */

function openNow() {
  const d = new Date(), day = d.getDay(), m = d.getHours() * 60 + d.getMinutes()
  if (day === 0) return false
  return day === 6 ? m >= 480 && m < 960 : m >= 450 && m < 1080
}

function Contact() {
  const [isOpen] = useState(openNow)
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:px-10">
        <div className="rounded-[28px] bg-card p-8 ring-1 ring-ink/5 sm:p-10 lg:col-span-5" data-reveal="up">
          <p className="kicker">Bezoek ons</p>
          <h2 className="display mt-5 text-[clamp(2rem,8vw,3rem)] lg:text-[2.3rem] xl:text-[2.6rem]">Kom langs in<br /><span className="text-volt">Barneveld</span></h2>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-start gap-4"><Icon name="pin" className="mt-0.5 h-5 w-5 text-steel" /><span>{site.street}<br />{site.city}</span></li>
            <li className="flex items-center gap-4"><Icon name="phone" className="h-5 w-5 text-steel" />{site.phone}</li>
            <li className="flex items-center gap-4"><Icon name="mail" className="h-5 w-5 text-steel" />{site.email}</li>
          </ul>
          <div className="mt-8 border-t border-line pt-6">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <span className={`live-dot h-2 w-2 rounded-full ${isOpen ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              {isOpen ? 'Nu open' : 'Nu gesloten'}
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              {hours.map(([d, h]) => <div key={d} className="flex justify-between"><dt className="text-steel">{d}</dt><dd className="font-medium">{h}</dd></div>)}
            </dl>
          </div>
          <a href="#afspraak" className="btn mt-8">Plan je afspraak <Icon name="arrow" className="h-4 w-4" /></a>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-[28px] bg-[#e4e5e1] ring-1 ring-ink/5 lg:col-span-7" data-reveal="up" style={{ '--delay': '.1s' }}>
          <MapArt />
        </div>
      </div>
    </section>
  )
}

// A drawn map (no tracking, no external tiles): roads draw themselves, the pin pulses
function MapArt() {
  const roads = [
    ['M-20 120 C 180 140, 320 90, 520 130 S 820 160, 920 120', 14, 0],
    ['M120 -20 C 140 140, 200 260, 180 420 S 160 560, 200 640', 10, 0.2],
    ['M-20 360 C 200 330, 380 380, 560 340 S 800 300, 920 330', 18, 0.35],
    ['M640 -20 C 600 160, 660 300, 620 460 S 600 560, 640 640', 10, 0.5],
    ['M300 640 C 340 520, 420 440, 560 340', 8, 0.65],
    ['M380 -20 C 360 80, 420 180, 400 260', 6, 0.8],
  ]
  return (
    <svg viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Kaartje met de ligging van Style Garage Customs">
      <rect width="900" height="620" fill="#e4e5e1" />
      {/* blocks and a park */}
      <g fill="#d9dad5">
        {[[30, 160, 70, 140], [220, 160, 130, 150], [420, 170, 110, 120], [700, 170, 160, 110], [220, 400, 120, 160], [700, 380, 160, 200], [30, 400, 120, 200]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="12" />)}
      </g>
      <rect x="440" y="400" width="140" height="180" rx="20" fill="#cfdccb" />
      <text x="510" y="495" textAnchor="middle" fontSize="13" fill="#7f8f7c" fontFamily="Geist Variable, sans-serif">Park</text>
      {roads.map(([d, w, delay], i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" pathLength="1" className="map-road" style={{ '--delay': `${delay}s` }} />
        </g>
      ))}
      <path d="M-20 360 C 200 330, 380 380, 560 340 S 800 300, 920 330" fill="none" stroke="#2f54ff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <text x="700" y="314" fontSize="12" fill="#5f646c" fontFamily="Geist Variable, sans-serif" transform="rotate(-4 700 314)">Voorbeeldweg</text>
      {/* pin */}
      <g transform="translate(450 361)">
        <circle r="22" fill="#2f54ff" opacity=".25" className="pin-pulse" />
        <circle r="9" fill="#2f54ff" stroke="#fff" strokeWidth="4" />
        <g transform="translate(18 -70)">
          <rect width="190" height="50" rx="14" fill="#0d0e10" />
          <text x="16" y="22" fontSize="14" fontWeight="800" fontStyle="italic" fill="#ece8e1" fontFamily="Archivo Variable, sans-serif" style={{ fontStretch: '125%' }}>STYLE GARAGE</text>
          <text x="16" y="38" fontSize="10.5" fill="#ece8e1" opacity=".6" fontFamily="Geist Variable, sans-serif">Voorbeeldweg 21 · Barneveld</text>
        </g>
      </g>
    </svg>
  )
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-20 text-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo light />
            <p className="display mt-8 max-w-sm text-xl leading-tight sm:text-2xl">Auto's houden mensen in beweging. <span className="text-volt-2">Wij houden auto's in beweging.</span></p>
          </div>
          <nav className="md:col-span-3" aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/40">Menu</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {nav.map((l) => <li key={l.id}><a href={`#${l.id}`} className="text-cream/75 transition hover:text-white">{l.label}</a></li>)}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/40">Contact</p>
            <p className="mt-5 text-sm leading-relaxed text-cream/75">{site.street}<br />{site.city}<br />{site.phone}<br />{site.email}</p>
            <a href="#afspraak" className="btn-light mt-6">Afspraak maken <Icon name="arrow" className="h-4 w-4" /></a>
          </div>
        </div>
      </div>

      <p className="footer-word display text-outline mt-20 select-none whitespace-nowrap px-4 text-center text-[9vw] text-cream/25" aria-hidden="true">Style Garage</p>

      <div className="mx-auto max-w-7xl border-t border-cream/10 px-6 pb-20 pt-8 text-xs leading-relaxed text-cream/45 lg:px-10 lg:pb-10">
        <p>
          Conceptwebsite gemaakt door <a href="/" className="text-cream/80 underline-offset-4 hover:underline">Sasha Parchevskyi</a>. {site.name} {site.sub} is een verzonnen bedrijf — adres, prijzen en tijden zijn voorbeelden.
        </p>
        <p className="mt-2">
          Foto's via Unsplash: {credits.map(([n, w], i) => <span key={n}>{n} ({w}){i < credits.length - 1 ? ', ' : '.'}</span>)}
        </p>
      </div>
    </footer>
  )
}
