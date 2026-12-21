import { Github, ExternalLink, Code2 } from 'lucide-react'
import { projects } from '../data'
import { Section, LinkButton } from './ui'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="card flex flex-col overflow-hidden !p-0 transition hover:-translate-y-1 hover:border-violet/60">
            {p.image
              ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="aspect-video w-full object-cover" />
              : <div className="grid aspect-video place-items-center bg-gradient-to-br from-blue/30 to-violet/10"><Code2 size={40} aria-hidden="true" /></div>}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-mist">{p.description}</p>
              <p className="mt-4 text-sm text-violet">{p.tech.join(', ')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <LinkButton href={p.repo}><Github size={16} />Code</LinkButton>
                {p.demo && <LinkButton href={p.demo}><ExternalLink size={16} />Live demo</LinkButton>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
