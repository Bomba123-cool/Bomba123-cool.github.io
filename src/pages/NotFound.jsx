import PageShell from '../components/PageShell'
import { Eyebrow, Icon } from '../components/ui'

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 pb-16 pt-32 text-center">
        <div className="accent text-[7rem] font-light leading-none tracking-tighter sm:text-[10rem]">404</div>
        <Eyebrow>Pagina niet gevonden</Eyebrow>
        <h1 className="text-3xl font-light leading-tight text-white sm:text-4xl">
          Oeps, deze pagina <span className="accent">bestaat niet</span>
        </h1>
        <p className="mt-5 max-w-lg text-slate-400">
          De link is misschien verouderd of er zit een typfout in het adres. Geen zorgen: via de knoppen hieronder kom je weer op de juiste plek.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="/" className="btn-primary">Naar de homepage <Icon name="arrow" className="h-4 w-4" /></a>
          <a href="/#contact" className="btn-ghost">Neem contact op</a>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-2 text-sm">
          {[['/#about', 'Over mij'], ['/#skills', 'Vaardigheden'], ['/#info', 'Info'], ['/#faq', 'FAQ']].map(([href, label]) => (
            <a key={href} href={href} className="chip !px-3 !py-1.5 !text-xs text-slate-400 transition hover:text-white">{label}</a>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
