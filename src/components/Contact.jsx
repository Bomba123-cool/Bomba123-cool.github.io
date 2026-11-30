import { useState } from 'react'
import Section from './Section'
import { Icon } from './ui'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact({ profile, number }) {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!ACCESS_KEY) {
      setStatus('error')
      setError('Het formulier is nog niet ingesteld: voeg VITE_WEB3FORMS_KEY toe aan .env')
      return
    }
    setStatus('sending')
    const data = Object.fromEntries(new FormData(form))
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Nieuw bericht via portfolio van ${data.name}`,
          from_name: 'Portfolio',
          ...data,
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      setStatus('success')
      form.reset()
      window.location.assign('/bedankt/')
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Verzenden mislukt. Probeer het later opnieuw.')
    }
  }

  const input = 'w-full rounded-lg border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-mint/60 focus:ring-2 focus:ring-mint/15'

  return (
    <Section id="contact" number={number} label="Contact" title="Heb je een idee? Laten we [samenwerken]">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <div className="card p-7">
            <p className="leading-relaxed text-slate-300">
              Vul het formulier in en je bericht komt direct in mijn inbox. Ik reageer meestal binnen 24 uur.
            </p>
          </div>
          <div className="card flex items-center gap-4 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-mint"><Icon name="pin" /></span>
            <div>
              <div className="text-xs uppercase tracking-[0.14em] text-slate-500">Locatie</div>
              <div className="mt-1 text-white">{profile.location}</div>
            </div>
          </div>
          <div className="card flex flex-1 flex-col justify-between gap-6 p-6">
            <div className="text-xs uppercase tracking-[0.14em] text-slate-500">Socials</div>
            <div className="flex flex-wrap gap-2">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2">
                  {s.label} <Icon name="arrow" className="h-3.5 w-3.5 -rotate-45" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-7 sm:p-8">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2"><span className="text-xs text-slate-400">Naam</span>
              <input name="name" required maxLength={80} autoComplete="name" placeholder="Je naam" className={input} /></label>
            <label className="space-y-2"><span className="text-xs text-slate-400">E-mail</span>
              <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="jij@voorbeeld.nl" className={input} /></label>
          </div>
          <label className="block space-y-2"><span className="text-xs text-slate-400">Onderwerp</span>
            <input name="topic" maxLength={120} placeholder="Waar gaat het over?" className={input} /></label>
          <label className="block space-y-2"><span className="text-xs text-slate-400">Bericht</span>
            <textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Vertel iets over je project…" className={`${input} resize-none`} /></label>
          <p className="text-xs leading-relaxed text-slate-500">
            Door dit formulier te versturen ga je akkoord met het verwerken van je gegevens zoals beschreven in het{' '}
            <a href="/privacy/" className="text-mint underline-offset-2 hover:underline">privacybeleid</a>.
          </p>
          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center !py-3 disabled:opacity-60">
            {status === 'sending' ? 'Verzenden…' : <>Verstuur bericht <Icon name="mail" className="h-4 w-4" /></>}
          </button>
          {status === 'success' && <p className="text-center text-sm text-mint">Bericht verzonden! Bedankt, ik neem snel contact op.</p>}
          {status === 'error' && <p className="text-center text-sm text-rose-400">{error}</p>}
        </form>
      </div>
    </Section>
  )
}
