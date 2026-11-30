import PageShell from '../components/PageShell'
import { Eyebrow } from '../components/ui'

const UPDATED = '30 november 2026'

const sections = [
  {
    title: 'Wie ben ik?',
    body: [
      'Deze website is van Sasha Parchevskyi, front-end developer uit Barneveld (Nederland). Ik ben verantwoordelijk voor de verwerking van de persoonsgegevens die via deze website binnenkomen.',
      'Vragen over privacy? Stuur me een bericht via het contactformulier op de homepage.',
    ],
  },
  {
    title: 'Welke gegevens verzamel ik?',
    body: ['Alleen de gegevens die je zelf invult in het contactformulier:'],
    list: ['Je naam', 'Je e-mailadres', 'Het onderwerp (optioneel)', 'De inhoud van je bericht'],
  },
  {
    title: 'Waarvoor gebruik ik je gegevens?',
    body: [
      'Ik gebruik je gegevens uitsluitend om je bericht te lezen en te beantwoorden, bijvoorbeeld over een project, stage of samenwerking. Ik gebruik ze niet voor nieuwsbrieven of reclame en verkoop ze nooit aan anderen.',
      'De grondslag hiervoor is je toestemming (je verstuurt het formulier zelf) en mijn gerechtvaardigd belang om op je vraag te reageren (artikel 6 lid 1 sub a en f AVG).',
    ],
  },
  {
    title: 'Welke diensten worden gebruikt?',
    body: ['Om deze website te laten werken, maak ik gebruik van deze externe diensten:'],
    list: [
      'Web3Forms — ontvangt het ingevulde contactformulier en stuurt het door naar mijn e-mail.',
      'Gmail (Google) — mijn e-mailprovider, waar je bericht binnenkomt.',
      'GitHub Pages (GitHub) — host deze website. GitHub kan technische gegevens zoals je IP-adres tijdelijk in serverlogs bewaren voor beveiliging.',
    ],
    after: 'Deze partijen verwerken gegevens volgens hun eigen privacybeleid. Een deel van deze diensten kan gegevens buiten de Europese Unie verwerken.',
  },
  {
    title: 'Cookies en tracking',
    body: [
      'Deze website gebruikt geen cookies, geen analytics en geen trackers. Lettertypes en afbeeldingen worden vanaf deze website zelf geladen, dus niet via externe diensten zoals Google Fonts.',
    ],
  },
  {
    title: 'Hoe lang bewaar ik je gegevens?',
    body: [
      'Ik bewaar je bericht zolang dat nodig is om je vraag af te handelen. Daarna verwijder ik het, uiterlijk 12 maanden na ons laatste contact — tenzij we samenwerken en ik de gegevens langer nodig heb.',
    ],
  },
  {
    title: 'Jouw rechten',
    body: ['Je hebt het recht om:'],
    list: [
      'je gegevens in te zien;',
      'je gegevens te laten corrigeren of verwijderen;',
      'je toestemming in te trekken;',
      'bezwaar te maken tegen de verwerking.',
    ],
    after:
      'Stuur hiervoor een bericht via het contactformulier; ik reageer binnen 4 weken. Ben je het niet eens met hoe ik met je gegevens omga, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).',
  },
  {
    title: 'Beveiliging',
    body: [
      'De website gebruikt een beveiligde HTTPS-verbinding en een strikte Content Security Policy, zodat alleen vertrouwde code op de pagina kan draaien.',
    ],
  },
]

export default function Privacy() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 md:pt-40">
        <Eyebrow>Privacy</Eyebrow>
        <h1 className="text-4xl font-light leading-tight text-white sm:text-5xl">
          <span className="accent">Privacybeleid</span>
        </h1>
        <p className="mt-4 text-sm text-slate-500">Laatst bijgewerkt: {UPDATED}</p>
        <p className="mt-6 text-lg leading-relaxed text-slate-400">
          Ik vind je privacy belangrijk. Hieronder lees je welke gegevens ik verzamel via deze website, waarom, en wat je rechten zijn.
        </p>

        <div className="mt-12 space-y-4">
          {sections.map((s, i) => (
            <section key={s.title} className="card p-6 sm:p-8">
              <h2 className="flex items-baseline gap-3 text-xl font-normal text-white">
                <span className="text-xs text-mint">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              <div className="mt-4 space-y-3 leading-relaxed text-slate-400">
                {s.body.map((p) => <p key={p}>{p}</p>)}
                {s.list && (
                  <ul className="space-y-2 pl-1">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.after && <p>{s.after}</p>}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10">
          <a href="/#contact" className="btn-primary">Vraag over privacy? Neem contact op</a>
        </div>
      </article>
    </PageShell>
  )
}
