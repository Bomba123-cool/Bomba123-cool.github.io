import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
        <a href="/" className="text-base font-semibold text-white">Sasha<span className="accent">P</span>.</a>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <a href="/projecten/" className="transition hover:text-white">Projecten</a>
          <a href="/#faq" className="transition hover:text-white">FAQ</a>
          <a href="/privacy/" className="transition hover:text-white">Privacybeleid</a>
          {profile.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">{s.label}</a>
          ))}
        </nav>
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName} · {profile.role}</span>
      </div>
    </footer>
  )
}
