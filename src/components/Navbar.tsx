import { useState } from 'react'
import { Menu, X, Command } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { site } from '../data/site'
export const label = (s: string) => (s === 'github' ? 'GitHub' : s[0].toUpperCase() + s.slice(1))
export const sections = ['about', 'skills', 'projects', 'experience', 'github', 'resume', 'contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-3 inset-x-3 z-50">
      <nav className="glass max-w-5xl mx-auto flex items-center justify-between px-4 py-2" aria-label="Main">
        <a href="#home" className="font-display font-bold grad text-lg">{site.name}</a>
        <ul className="hidden lg:flex gap-5 text-sm">{sections.map(s => <li key={s}><a className="hover:text-cyan-400" href={`#${s}`}>{label(s)}</a></li>)}</ul>
        <div className="flex items-center gap-2">
          <button className="hidden lg:flex glass px-2 py-1 text-xs items-center gap-1" onClick={() => dispatchEvent(new Event('open-palette'))}><Command size={12} />K</button>
          <ThemeToggle />
          <button className="lg:hidden glass p-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </nav>
      {open && <ul className="glass lg:hidden mt-2 p-4 grid gap-3 max-w-5xl mx-auto">{sections.map(s => <li key={s}><a className="block py-1" href={`#${s}`} onClick={() => setOpen(false)}>{label(s)}</a></li>)}</ul>}
    </header>
  )
}
