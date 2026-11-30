import Section from './Section'

// Renders nothing until real reviews are added in data.js
export default function Testimonials({ testimonials }) {
  if (!testimonials.length) return null
  return (
    <Section id="reviews" number="04" label="Reviews" title="Wat [klanten] zeggen">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name + t.text.slice(0, 20)} className="card flex flex-col justify-between gap-8 p-7">
            <blockquote className="leading-relaxed text-slate-300">
              <span className="accent mb-2 block text-4xl leading-none">“</span>
              {t.text}
            </blockquote>
            <figcaption className="flex items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <div className="font-medium text-white">{t.name}</div>
                {t.role && <div className="text-sm text-slate-500">{t.role}</div>}
              </div>
              {t.project && <span className="chip text-mint">{t.project}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
