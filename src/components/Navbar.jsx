import { useEffect, useState } from 'react'
import { Icon } from './ui'
import { testimonials } from '../data'

// hide the Reviews link until there are real reviews
const navLinks = () => links.filter((l) => l.id !== 'reviews' || testimonials.length > 0)

export const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Over mij' },
  { id: 'skills', label: 'Vaardigheden' },
  { id: 'info', label: 'Info' },
  { id: 'projecten', label: 'Projecten', href: '/projecten/' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ profile }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const isHome = !!document.getElementById('home')
    const page = navLinks().find((l) => l.href && location.pathname.startsWith(l.href))
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      if (!isHome) return setActive(page ? page.id : null)
      const pos = window.scrollY + window.innerHeight / 3
      let current = 'home'
      for (const { id } of navLinks()) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= pos) current = id // page links (Projecten) have no section, so they are skipped
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = navLinks().at(-1).id
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="/" className="text-lg font-semibold tracking-tight text-white">
          Sasha<span className="accent">P</span>.
        </a>

        {/* grouped pill nav, like the reference */}
        <ul className="hidden overflow-hidden rounded-lg border border-line bg-white/[0.02] lg:flex">
          {navLinks().map((l, i) => (
            <li key={l.id} className={i ? 'border-l border-line' : ''}>
              <a href={l.href || `/#${l.id}`}
                className={`block px-4 py-1.5 text-[13px] transition ${active === l.id ? 'bg-white/[0.07] text-white' : 'text-slate-400 hover:text-white'}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.socials[0]?.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-line text-slate-400 transition hover:text-white sm:flex">
            <Icon name="code" className="h-4 w-4" />
          </a>
          <a href="/#contact" className="btn-primary hidden !py-2 sm:inline-flex">Neem contact op</a>
          <button onClick={() => setOpen(!open)} aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-slate-300 lg:hidden">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-line bg-bg/95 px-5 py-4 backdrop-blur-xl lg:hidden">
          {navLinks().map((l) => (
            <li key={l.id}>
              <a href={l.href || `/#${l.id}`} onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-2.5 text-sm ${active === l.id ? 'bg-white/[0.07] text-white' : 'text-slate-400'}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
