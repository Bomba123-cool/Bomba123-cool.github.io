import { useState } from 'react'
import Section from './Section'
import { Icon } from './ui'

const chipColor = {
  Frontend: 'text-mint',
  Styling: 'text-sky-300',
  Backend: 'text-amber-300',
  Tools: 'text-violet-300',
  Design: 'text-rose-300',
}

export default function Skills({ skills, categories }) {
  const [selected, setSelected] = useState([])
  const toggle = (c) => setSelected((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))
  const shown = selected.length ? skills.filter((s) => selected.includes(s.category)) : skills

  return (
    <Section id="skills" number="02" label="Vaardigheden" title="Technologieën waarmee ik [dagelijks] werk"
      aside={<span className="text-sm text-slate-500">{shown.length} van {skills.length} vaardigheden</span>}>
      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <aside className="card h-fit p-5">
          <div className="mb-4 text-sm font-medium text-white">Kies categorie:</div>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 lg:flex-col">
            {categories.map((c) => (
              <li key={c}>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-400 hover:text-white">
                  <input type="checkbox" checked={selected.includes(c)} onChange={() => toggle(c)}
                    className="h-4 w-4 cursor-pointer appearance-none rounded border border-slate-600 bg-transparent transition checked:border-mint checked:bg-mint" />
                  {c}
                </label>
              </li>
            ))}
          </ul>
          {selected.length > 0 && (
            <button onClick={() => setSelected([])} className="mt-5 text-xs text-mint hover:underline">Alles tonen</button>
          )}
        </aside>

        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((s) => (
            <article key={s.name} className="group flex flex-col bg-surface p-6 transition hover:bg-surface-2">
              <div className="mb-6 flex h-24 items-center justify-center rounded-lg bg-white/[0.02]">
                <span className="text-4xl font-light text-slate-300 transition group-hover:scale-110 group-hover:text-mint">{s.short}</span>
              </div>
              <div className="mb-3 flex gap-2">
                <span className="chip text-slate-400">Niveau {s.level}%</span>
                <span className={`chip ${chipColor[s.category]}`}><Icon name="grid" className="h-3 w-3" />{s.category}</span>
              </div>
              <h3 className="font-medium text-white">{s.name}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-400">{s.text}</p>
              <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="bar h-full rounded-full bg-gradient-to-r from-mint to-teal" style={{ '--w': `${s.level}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
