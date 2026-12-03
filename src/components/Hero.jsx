import Photo from './Photo'
import { Accent, Eyebrow, Icon } from './ui'

export default function Hero({ profile, hero }) {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 md:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="glow pointer-events-none absolute -bottom-40 left-1/2 h-[600px] w-[1100px] -translate-x-1/2" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <Accent text={hero.title} />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-400">{hero.text}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">Neem contact op <Icon name="arrow" className="h-4 w-4" /></a>
            <a href="/projecten/" className="btn-ghost">Bekijk projecten</a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-mint">{s.label}</a>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="card overflow-hidden p-2">
            <Photo src={profile.photo} alt={`${profile.firstName} ${profile.lastName}, ${profile.role} uit ${profile.location.split(',')[0]}`} fetchPriority="high"
              initials={profile.firstName[0] + profile.lastName[0]} className="aspect-[4/5] w-full rounded-lg" />
          </div>
          {/* floating info card */}
          <div className="card absolute -bottom-6 -left-4 flex items-center gap-3 bg-surface/90 px-4 py-3 backdrop-blur sm:-left-10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
            </span>
            <div>
              <div className="text-sm font-medium text-white">{profile.firstName} {profile.lastName}</div>
              <div className="text-xs text-slate-400">{profile.available ? 'Beschikbaar voor projecten' : profile.role}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
