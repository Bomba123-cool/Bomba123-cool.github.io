import { useEffect, useMemo, useState } from 'react'
import Icon from './icons'
import Plate from './Plate'
import { services, site } from './data'
import { openDays, plateOk, slotsFor } from './planning'

// Booking demo in four steps: number plate → services → day and time → contact details,
// ending in a "work order" card. Nothing is sent anywhere.

const extra = { id: 'customs', title: 'Customs-project', icon: 'car', price: 0, text: 'Velgen, wrap, verlagen — we bellen je' }
const options = [...services, extra]
const labels = ['Auto', 'Diensten', 'Moment', 'Gegevens']

export default function Booking() {
  const days = useMemo(() => openDays(12), [])
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState('')
  const [plate, setPlate] = useState('')
  const [picked, setPicked] = useState([])
  const [day, setDay] = useState(days[0].key)
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [code] = useState(() => `SG-${Math.floor(1000 + Math.random() * 9000)}`)

  // the hero form and the service cards can fill in the first steps
  useEffect(() => {
    const on = (e) => {
      const { plate: p, service } = e.detail
      if (p) setPlate(p)
      if (service) setPicked((s) => (s.includes(service) ? s : [...s, service]))
      setDir('')
      setStep(p && plateOk(p) ? (service ? 2 : 1) : 0)
    }
    window.addEventListener('garage:prefill', on)
    return () => window.removeEventListener('garage:prefill', on)
  }, [])

  const dayObj = days.find((d) => d.key === day)
  const slots = slotsFor(dayObj)
  const total = picked.reduce((s, id) => s + (options.find((o) => o.id === id)?.price || 0), 0)
  const canNext = [plateOk(plate), picked.length > 0, !!time, name.trim().length > 1 && phone.replace(/\D/g, '').length >= 10][step]

  const go = (n) => { setDir(n < step ? 'back' : ''); setStep(n) }
  const toggle = (id) => setPicked((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const reset = () => { setPicked([]); setTime(''); setDir(''); setStep(0); setPlate('') }
  const submit = (e) => { e.preventDefault(); if (canNext) go(step < 3 ? step + 1 : 4) }

  return (
    <section id="afspraak" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="kicker" data-reveal="up">Online afspraak</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.2rem)]" data-reveal="up" style={{ '--delay': '.08s' }}>
            Plan in <span className="text-volt">4 stappen</span>
          </h2>
          <p className="mt-6 max-w-md text-steel" data-reveal="up" style={{ '--delay': '.16s' }}>
            Vul je kenteken in, kies wat er moet gebeuren en pak een tijd die jou past. Je ziet direct welke plekken nog vrij zijn.
          </p>

          <ol className="mt-10 space-y-1" data-reveal="up" style={{ '--delay': '.24s' }}>
            {labels.map((l, i) => {
              const done = i < step, now = i === step
              return (
                <li key={l}>
                  <button type="button" disabled={i > step || step === 4} onClick={() => go(i)}
                    className={`flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition ${now ? 'bg-white shadow-sm' : 'hover:bg-white/50'} disabled:hover:bg-transparent`}>
                    <span className={`grid h-9 w-9 place-items-center rounded-full border text-sm font-semibold transition ${done || step === 4 ? 'border-volt bg-volt text-white' : now ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink/40'}`}>
                      {done || step === 4 ? <Icon name="check" className="h-4 w-4" strokeWidth={2.4} /> : i + 1}
                    </span>
                    <span className={`font-medium ${now ? 'text-ink' : done ? 'text-ink/70' : 'text-ink/35'}`}>{l}</span>
                    {i === 0 && plateOk(plate) && <span className="ml-auto"><Plate value={plate} size="sm" className="w-[7.5rem]" /></span>}
                    {i === 1 && picked.length > 0 && step > 1 && <span className="ml-auto text-sm text-steel">{picked.length} gekozen</span>}
                    {i === 2 && time && step > 2 && <span className="ml-auto text-sm text-steel">{dayObj.weekday} {dayObj.day} {dayObj.month}, {time}</span>}
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="min-w-0 lg:col-span-7" data-reveal="right">
          <div className="relative overflow-hidden rounded-[28px] bg-card p-6 shadow-[0_40px_80px_-50px_rgb(13_14_16/.5)] ring-1 ring-ink/5 sm:p-9">
            {step < 4 && (
              <div className="mb-8 h-1 overflow-hidden rounded-full bg-ink/8">
                <div className="h-full rounded-full bg-volt transition-[width] duration-700 ease-out" style={{ width: `${((step + 1) / 4) * 100}%` }} />
              </div>
            )}

            <form onSubmit={submit} noValidate>
              {step === 0 && (
                <div key="s0" className={`wizard-step ${dir}`}>
                  <h3 className="display text-2xl sm:text-3xl">Wat is je kenteken?</h3>
                  <p className="mt-2 text-sm text-steel">Typ gewoon door, de streepjes komen vanzelf.</p>
                  <Plate value={plate} onChange={setPlate} size="lg" className="mt-7 max-w-sm" id="kenteken-wizard" />
                  <p className="mt-4 flex items-center gap-2 text-xs text-steel">
                    <Icon name="shield" className="h-4 w-4" /> Demo: je kenteken wordt nergens opgeslagen of opgezocht.
                  </p>
                </div>
              )}

              {step === 1 && (
                <div key="s1" className={`wizard-step ${dir}`}>
                  <h3 className="display text-2xl sm:text-3xl">Wat mogen we doen?</h3>
                  <p className="mt-2 text-sm text-steel">Kies één of meer diensten.</p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {options.map((o) => {
                      const on = picked.includes(o.id)
                      return (
                        <button type="button" key={o.id} onClick={() => toggle(o.id)} aria-pressed={on} className={`svc-pick ${on ? 'on' : ''}`}>
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper"><Icon name={o.icon} className="h-5 w-5" /></span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold">{o.title}</span>
                            <span className="block text-xs text-steel">{o.price ? `vanaf €${o.price}` : 'prijs op maat'}</span>
                          </span>
                          <span className="svc-check"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} /></span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div key="s2" className={`wizard-step ${dir}`}>
                  <h3 className="display text-2xl sm:text-3xl">Wanneer past het?</h3>
                  <p className="mt-2 text-sm text-steel">Doorgestreepte tijden zijn al bezet.</p>
                  <div className="days-scroll -mx-6 mt-7 flex gap-2 overflow-x-auto px-6 pb-1 sm:-mx-9 sm:px-9">
                    {days.map((d) => (
                      <button type="button" key={d.key} onClick={() => { setDay(d.key); setTime('') }} className={`day ${day === d.key ? 'on' : ''}`} aria-pressed={day === d.key}>
                        <span className="text-[11px] uppercase tracking-wider opacity-60">{d.weekday}</span>
                        <span className="display mt-1 text-2xl not-italic">{d.day}</span>
                        <span className="text-[11px] opacity-60">{d.month}</span>
                      </button>
                    ))}
                  </div>
                  <div key={day} className="wizard-step mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {slots.map((s) => (
                      <button type="button" key={s.time} disabled={s.taken} onClick={() => setTime(s.time)} className={`slot ${time === s.time ? 'on' : ''}`} aria-pressed={time === s.time}>
                        {s.time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div key="s3" className={`wizard-step ${dir}`}>
                  <h3 className="display text-2xl sm:text-3xl">Hoe bereiken we je?</h3>
                  <p className="mt-2 text-sm text-steel">We bellen alleen als er iets verandert.</p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <label className="field">
                      <Icon name="user" className="h-5 w-5 shrink-0 text-steel" />
                      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Je naam" autoComplete="name" aria-label="Naam" />
                    </label>
                    <label className="field">
                      <Icon name="phone" className="h-5 w-5 shrink-0 text-steel" />
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="06 12345678" inputMode="tel" autoComplete="tel" aria-label="Telefoonnummer" />
                    </label>
                  </div>
                  <div className="mt-6 rounded-2xl bg-paper p-4 text-sm">
                    <div className="flex justify-between gap-4"><span className="text-steel">Moment</span><span className="font-medium first-letter:uppercase">{dayObj.long}, {time}</span></div>
                    <div className="mt-2 flex justify-between gap-4"><span className="text-steel">Diensten</span><span className="text-right font-medium">{picked.map((id) => options.find((o) => o.id === id).title).join(', ')}</span></div>
                  </div>
                </div>
              )}

              {step === 4 && <WorkOrder code={code} plate={plate} picked={picked} total={total} day={dayObj} time={time} name={name} onReset={reset} />}

              {step < 4 && (
                <div className="mt-9 flex items-center justify-between gap-4 border-t border-line pt-6">
                  <div>
                    {step > 0 ? (
                      <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-2 text-sm font-medium text-steel transition hover:text-ink">
                        <Icon name="back" className="h-4 w-4" /> Terug
                      </button>
                    ) : <span className="text-sm text-steel">Stap 1 van 4</span>}
                  </div>
                  <div className="flex items-center gap-5">
                    {total > 0 && step > 0 && <span className="hidden text-sm text-steel sm:inline">vanaf <b className="text-ink">€{total}</b></span>}
                    <button type="submit" disabled={!canNext} className="btn disabled:cursor-not-allowed disabled:opacity-35">
                      {step === 3 ? 'Afspraak bevestigen' : 'Volgende'} <Icon name="arrow" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkOrder({ code, plate, picked, total, day, time, name, onReset }) {
  return (
    <div className="order relative">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-volt">Werkorder {code}</p>
          <h3 className="display mt-3 text-3xl sm:text-4xl">Tot dan, {name.trim().split(' ')[0]}!</h3>
        </div>
        <Plate value={plate} className="w-44" />
      </div>

      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
        <div className="bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-steel">Wanneer</p>
          <p className="mt-1 font-semibold first-letter:uppercase">{day.long}</p>
          <p className="display mt-1 text-2xl not-italic">{time}</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-steel">Waar</p>
          <p className="mt-1 font-semibold">{site.name} {site.sub}</p>
          <p className="text-sm text-steel">{site.street}, {site.city}</p>
        </div>
      </div>

      <ul className="mt-6 divide-y divide-line">
        {picked.map((id) => {
          const o = options.find((x) => x.id === id)
          return (
            <li key={id} className="flex items-center justify-between py-3 text-sm">
              <span className="flex items-center gap-3"><Icon name={o.icon} className="h-4 w-4 text-steel" /> {o.title}</span>
              <span className="font-medium">{o.price ? `vanaf €${o.price}` : 'op maat'}</span>
            </li>
          )
        })}
      </ul>
      <div className="mt-2 flex items-center justify-between border-t-2 border-ink pt-4">
        <span className="font-semibold">Indicatie</span>
        <span className="display text-2xl not-italic">€{total}</span>
      </div>

      <p className="mt-6 max-w-[60%] text-xs text-steel">Dit is een demo: er is niets verstuurd en er staat geen echte afspraak.</p>
      <button type="button" onClick={onReset} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-volt">
        <Icon name="plus" className="h-4 w-4" /> Nog een afspraak
      </button>
      <div className="stamp pointer-events-none absolute -bottom-1 right-2 rounded-lg border-[3px] border-volt px-3 py-1 font-display text-lg font-extrabold uppercase tracking-widest text-volt opacity-0 sm:right-6">
        Ingepland
      </div>
    </div>
  )
}
