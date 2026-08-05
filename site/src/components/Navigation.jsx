import { useEffect, useState } from 'react'
import { Menu, X, Mountain } from 'lucide-react'
import { SECTIONS } from '../data/sections'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cave/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 font-display text-lg tracking-tight">
          <Mountain className="w-5 h-5 text-clarity" />
          <span>The Summit</span>
        </button>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {SECTIONS.filter((s) => s.id !== 'hero').map((s) => (
            <li key={s.id}>
              <button
                onClick={() => scrollTo(s.id)}
                className="hover:text-clarity transition-colors capitalize"
              >
                {s.title || s.id.replace(/-/g, ' ')}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div className="md:hidden bg-cave/95 backdrop-blur-md border-b border-white/10 px-6 pb-6">
          <ul className="space-y-4">
            {SECTIONS.filter((s) => s.id !== 'hero').map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => scrollTo(s.id)}
                  className="block w-full text-left py-2 hover:text-clarity transition-colors capitalize"
                >
                  {s.title || s.id.replace(/-/g, ' ')}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
