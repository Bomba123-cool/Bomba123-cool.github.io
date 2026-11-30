import Navbar from './Navbar'
import Footer from './Footer'
import { profile } from '../data'

// Layout for the standalone pages (bedankt, privacy, 404)
export default function PageShell({ children }) {
  return (
    <>
      <Navbar profile={profile} />
      <main className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="glow pointer-events-none absolute -top-60 left-1/2 h-[600px] w-[1100px] -translate-x-1/2" />
        <div className="relative">{children}</div>
      </main>
      <Footer />
    </>
  )
}
