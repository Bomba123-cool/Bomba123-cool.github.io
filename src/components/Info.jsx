import { useState } from 'react'
import Section from './Section'
import { Icon } from './ui'

const tabIcons = ['layers', 'code', 'user']

export default function Info({ info }) {
  const [tab, setTab] = useState(0)
  const current = info.tabs[tab]

  return (
    <Section id="info" number="03" label="Info" title="Mijn [traject] tot nu toe">
      {/* numbered tab bar like the reference */}
      <div className="mb-6 flex overflow-x-auto rounded-xl border border-line bg-surface">
        {info.tabs.map((t, i) => (
          <button key={t.label} onClick={() => setTab(i)}
            className={`flex flex-1 items-center gap-2 whitespace-nowrap px-5 py-3.5 text-sm transition ${i ? 'border-l border-line' : ''} ${
              tab === i ? 'bg-white/[0.06] text-white' : 'text-slate-500 hover:text-slate-200'}`}>
            <span className={tab === i ? 'text-mint' : ''}>0{i + 1}</span> / {t.label}
          </button>
        ))}
      </div>

      {current.items && (
        <div className="grid gap-4 md:grid-cols-2">
          {current.items.map((it) => (
            <div key={it.title} className="card flex flex-col gap-8 p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-mint">
                  <Icon name={tabIcons[tab]} />
                </span>
                <span className="chip text-slate-400">{it.period}</span>
              </div>
              <div>
                <h3 className="text-xl font-light text-white">{it.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{it.text}</p>
                {it.url && (
                  <a href={it.url} {...(it.url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="mt-4 inline-flex items-center gap-1.5 text-sm text-mint hover:underline">
                    {it.linkLabel || 'Bekijk'} <Icon name="arrow" className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {current.facts && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {current.facts.map((f) => (
            <div key={f.label} className="card p-6">
              <div className="text-xs uppercase tracking-[0.14em] text-slate-500">{f.label}</div>
              <div className="mt-3 text-lg font-light text-white">{f.value}</div>
            </div>
          ))}
        </div>
      )}
    </Section>
  )
}
