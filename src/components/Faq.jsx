import Section from './Section'
import { Icon } from './ui'

export default function Faq({ faq, number }) {
  return (
    <Section id="faq" number={number} label="FAQ" title="Veelgestelde [vragen]"
      aside={<a href="#contact" className="btn-ghost">Andere vraag? <Icon name="arrow" className="h-4 w-4" /></a>}>
      <div className="card divide-y divide-line">
        {faq.map((item, i) => (
          <details key={item.q} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-white transition hover:bg-white/[0.02] sm:px-8 [&::-webkit-details-marker]:hidden">
              <span className="flex items-baseline gap-4">
                <span className="text-xs text-mint">0{i + 1}</span>
                <span className="text-base font-normal sm:text-lg">{item.q}</span>
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-slate-400 transition group-open:rotate-45 group-open:text-mint">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M5 12h14" /></svg>
              </span>
            </summary>
            <p className="px-6 pb-6 pl-14 leading-relaxed text-slate-400 sm:px-8 sm:pl-[4.25rem]">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
