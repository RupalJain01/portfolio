import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { profile } from '../data'
import { LinkButton, Socials } from './ui'

const roles = ['Computer Science & AI/ML Student', 'Aspiring Software Developer', 'Problem Solver']

function useTyped() {
  const [text, setText] = useState(roles[0])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0, j = 0, del = false, id
    const tick = () => {
      const r = roles[i]
      j += del ? -1 : 1
      setText(r.slice(0, j))
      let d = del ? 35 : 70
      if (!del && j === r.length) { del = true; d = 1500 }
      else if (del && j === 0) { del = false; i = (i + 1) % roles.length; d = 300 }
      id = setTimeout(tick, d)
    }
    id = setTimeout(tick, 600)
    return () => clearTimeout(id)
  }, [])
  return text
}

export default function Hero() {
  const typed = useTyped()
  return (
    <div id="home" className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-28">
      <div>
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-mist"><span className="h-2 w-2 rounded-full bg-blue" />2nd year · B.Tech CSE (AI & ML)</span>
        <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">Hi, I'm <span className="bg-gradient-to-r from-blue to-violet bg-clip-text text-transparent">{profile.name}.</span></h1>
        <p className="mt-5 h-8 font-mono text-lg text-violet" aria-label={roles.join(', ')}>{typed}<span className="caret">▍</span></p>
        <p className="mt-4 text-xl">Building my skills, turning ideas into code, and creating meaningful digital experiences.</p>
        <p className="mt-4 max-w-xl leading-7 text-mist">I'm a Computer Science student passionate about programming, problem-solving and exploring the world of AI and technology. I enjoy learning new concepts and applying them through practical projects.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn primary" href="#projects">View My Projects</a>
          <LinkButton href={profile.resume} download><Download size={16} />Download Resume</LinkButton>
          <a className="btn ghost" href="#contact">Contact Me</a>
        </div>
        <div className="mt-6"><Socials /></div>
      </div>
      <div className="relative mx-auto w-full max-w-xs">
        <figure className="rounded-t-full rounded-b-3xl bg-gradient-to-br from-blue to-violet p-[2px] shadow-[0_0_60px_-10px_rgb(var(--blue)/.5)]">
          <div className="overflow-hidden rounded-t-full rounded-b-[22px] bg-panel">
            {profile.photo
              ? <img src={profile.photo} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
              : <div role="img" aria-label="Profile photo placeholder" className="grid aspect-[4/5] place-items-center font-display text-7xl font-extrabold">RJ</div>}
          </div>
        </figure>
        {['Python', 'C++', 'AI / ML'].map((t, i) => (
          <span key={t} style={{ animationDelay: `${i * -2}s` }} className={`float glass absolute rounded-full px-3 py-1.5 font-mono text-xs ${['-left-4 top-16', '-right-3 top-1/2', 'bottom-10 -left-2'][i]}`}>{t}</span>
        ))}
      </div>
    </div>
  )
}
