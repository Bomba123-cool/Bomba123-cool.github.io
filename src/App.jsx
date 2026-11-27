import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Info from './components/Info'
import Contact from './components/Contact'
import { profile, hero, about, skills, skillCategories, info } from './data'

export default function App() {
  return (
    <>
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} hero={hero} />
        <About about={about} />
        <Skills skills={skills} categories={skillCategories} />
        <Info info={info} />
        <Contact profile={profile} />
      </main>
      <footer className="border-t border-line px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <span className="text-base font-semibold text-white">Sasha<span className="accent">P</span>.</span>
          <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName} · {profile.role}</span>
        </div>
      </footer>
    </>
  )
}
