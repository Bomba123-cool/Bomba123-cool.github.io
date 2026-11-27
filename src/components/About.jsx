import Section from './Section'
import { Icon } from './ui'

export default function About({ about }) {
  return (
    <Section id="about" number="01" label="Over mij" title={about.title}>
      <div className="card grid overflow-hidden lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => <p key={i} className="leading-relaxed text-slate-300">{p}</p>)}
          </div>
          <a href="#contact" className="btn-primary self-start">Laten we samenwerken</a>
        </div>
        <div className="grid grid-cols-2 border-t border-line lg:border-l lg:border-t-0">
          {about.stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col justify-between gap-10 p-6 sm:p-8 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line' : ''}`}>
              <Icon name={s.icon} className="h-7 w-7 text-slate-300" />
              <div>
                <div className="text-2xl font-light text-white sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-sm text-slate-400">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
