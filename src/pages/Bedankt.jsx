import PageShell from '../components/PageShell'
import { Eyebrow, Icon } from '../components/ui'

export default function Bedankt() {
  return (
    <PageShell>
      <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 pb-16 pt-32 text-center">
        <span className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface text-mint">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <Eyebrow>Bericht verzonden</Eyebrow>
        <h1 className="text-4xl font-light leading-tight text-white sm:text-5xl">
          Bedankt voor je <span className="accent">bericht!</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-400">
          Ik heb je bericht ontvangen en reageer meestal binnen 24 uur. Houd ook je spam-map in de gaten voor mijn antwoord.
        </p>

        <div className="mt-12 grid w-full gap-4 text-left sm:grid-cols-3">
          {[
            ['01', 'Ik lees je bericht', 'Ik bekijk je vraag of projectidee.'],
            ['02', 'Ik neem contact op', 'Je krijgt een reactie op je e-mail.'],
            ['03', 'We gaan aan de slag', 'Samen bepalen we de volgende stap.'],
          ].map(([n, t, d]) => (
            <div key={n} className="card p-5">
              <div className="text-xs text-mint">{n}</div>
              <div className="mt-2 font-medium text-white">{t}</div>
              <div className="mt-1 text-sm text-slate-400">{d}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="/" className="btn-primary">Terug naar home <Icon name="arrow" className="h-4 w-4" /></a>
          <a href="https://github.com/Bomba123-cool" target="_blank" rel="noopener noreferrer" className="btn-ghost">Bekijk mijn GitHub</a>
        </div>
      </section>
    </PageShell>
  )
}
