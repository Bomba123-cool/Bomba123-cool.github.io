import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Info from './components/Info'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { profile, hero, about, skills, skillCategories, info, testimonials, faq } from './data'

export default function App() {
  // keep section numbers continuous when the reviews section is hidden
  const n = testimonials.length ? 5 : 4

  // links like /#faq from other pages: scroll once the sections exist
  useEffect(() => {
    const el = window.location.hash && document.querySelector(window.location.hash)
    if (el) requestAnimationFrame(() => el.scrollIntoView())
  }, [])
  return (
    <>
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} hero={hero} />
        <About about={about} />
        <Skills skills={skills} categories={skillCategories} />
        <Info info={info} />
        <Testimonials testimonials={testimonials} />
        <Faq faq={faq} number={`0${n}`} />
        <Contact profile={profile} number={`0${n + 1}`} />
      </main>
      <Footer />
    </>
  )
}
