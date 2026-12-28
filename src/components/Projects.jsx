import { Github, ExternalLink, Code2 } from 'lucide-react'
import { projects } from '../data'
import { Section, LinkButton, Reveal } from './ui'

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 100}>
            <article onMouseMove={spot} className="spot group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 transition duration-300 hover:-translate-y-1.5 hover:border-violet/60 hover:shadow-[0_20px_50px_-20px_rgb(var(--blue)/.5)]">
              <div className="relative aspect-video overflow-hidden">
                {p.image
                  ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  : <div className="grid h-full place-items-center bg-gradient-to-br from-blue/30 to-violet/15 transition duration-500 group-hover:scale-105"><Code2 size={40} aria-hidden="true" /></div>}
                <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-mist">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full bg-blue/10 px-3 py-1 font-mono text-xs text-violet">{t}</li>)}</ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <LinkButton href={p.repo}><Github size={16} />Code</LinkButton>
                  {p.demo && <LinkButton href={p.demo}><ExternalLink size={16} />Live demo</LinkButton>}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
