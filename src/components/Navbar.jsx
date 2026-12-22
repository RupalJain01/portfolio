import { useEffect, useRef, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { profile } from '../data'

const links = ['About', 'Skills', 'Projects', 'Achievements', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const bar = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* storage unavailable */ }
  }, [theme])

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach((l) => { const el = document.getElementById(l.toLowerCase()); if (el) io.observe(el) })
    const onScroll = () => { const d = document.documentElement.scrollHeight - innerHeight; bar.current.style.transform = `scaleX(${d > 0 ? scrollY / d : 0})` }
    addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/70 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-lg font-extrabold">{profile.name}<span className="text-blue">.</span></a>
        <div className="flex items-center gap-2 md:order-last">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition hover:border-violet">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="grid h-9 w-9 place-items-center md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 text-sm md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((l) => {
            const on = active === l.toLowerCase()
            return <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className={`border-b-2 pb-1 transition ${on ? 'border-blue text-white' : 'border-transparent text-mist hover:text-white'}`}>{l}</a></li>
          })}
        </ul>
      </nav>
      <div ref={bar} className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-blue to-violet" />
    </header>
  )
}
