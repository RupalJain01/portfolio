import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data'

const links = ['About', 'Skills', 'Projects', 'Achievements', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-ink/70 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-lg font-extrabold">{profile.name}</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 text-sm text-mist md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((l) => <li key={l}><a className="hover:text-white" href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}
