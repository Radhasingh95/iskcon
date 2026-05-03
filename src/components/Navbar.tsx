import  { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', url: '#home' },
  { label: 'About', url: '#about' },
  { label: 'Events', url: '#events' },
  { label: 'Contact', url: '#contact' },
]

function NavLink({ label, url }: { label: string; url: string }) {
  return (
    <a href={url} className="relative text-cream-100/70 hover:text-gold-400 text-sm font-semibold tracking-wide transition-colors duration-300 group">
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-500 group-hover:w-full transition-all duration-300" />
    </a>
  )
}

function MobileNavLink({ label, url, onClose }: { label: string; url: string; onClose: () => void }) {
  return (
    <a href={url} onClick={onClose} className="text-cream-100/70 hover:text-gold-400 text-sm font-semibold tracking-wide transition-colors">
      {label}
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navBg = scrolled
  ? 'bg-purple-700 shadow-lg'
  : 'bg-purple-700'
  const bar1 = menuOpen ? 'rotate-45 translate-y-2' : ''
  const bar2 = menuOpen ? 'opacity-0' : ''
  const bar3 = menuOpen ? '-rotate-45 -translate-y-2' : ''
  const mobileMenuClass = menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'

  return (
    <nav className={'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ' + navBg}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <a href="#home" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center text-lg">
            <img src="/iskcon_logo.jpeg" alt="" />
          </div>
          <div className="leading-tight">
            <p className="font-serif text-gold-500 text-base font-semibold tracking-wide">ISKCON</p>
            <p className="text-gold-500 text-[10px] tracking-[0.2em] uppercase">Ghaziabad</p>
          </div>
          <div className="leading-tight">
            <p className="font-serif text-cream-100 text-base font-semibold tracking-wide">Crossing Republik</p>
            <p className="text-cream-100 text-[10px] tracking-[0.2em] ">Congregation</p>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <NavLink key={item.label} label={item.label} url={item.url} />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#donate" className="hidden md:inline-flex items-center gap-2 bg-pink-300 hover:bg-pink-200 text-navy-900 text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300">
             Donate
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
            <span className={'block w-6 h-px bg-cream-100 transition-all duration-300 ' + bar1} />
            <span className={'block w-6 h-px bg-cream-100 transition-all duration-300 ' + bar2} />
            <span className={'block w-6 h-px bg-cream-100 transition-all duration-300 ' + bar3} />
          </button>
        </div>
      </div>

      <div className={'md:hidden transition-all duration-300 overflow-hidden ' + mobileMenuClass}>
        <div className="bg-navy-900 px-6 py-4 flex flex-col gap-4 border-t border-gold-500/20">
          {navLinks.map((item) => (
            <MobileNavLink key={item.label} label={item.label} url={item.url} onClose={() => setMenuOpen(false)} />
          ))}
          <a href="#donate" className="inline-flex items-center justify-center bg-gold-500 text-navy-900 text-sm font-semibold px-5 py-2.5 rounded-full mt-2">
             Donate Now
          </a>
        </div>
      </div>
    </nav>
  )
}