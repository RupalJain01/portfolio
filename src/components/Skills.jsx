import { useEffect, useRef, useState } from 'react'
import { Code2, Brain, Wrench, Sparkles } from 'lucide-react'
import { skills } from '../data'
import { Section } from './ui'

const icons = { Programming: Code2, 'Core concepts': Brain, Tools: Wrench }
const exploring = ['Machine Learning', 'Artificial Intelligence', 'Problem Solving', 'Software Development']

function SkillCard({ group, items, index }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const Icon = icons[group] || Sparkles
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={spot} style={{ transitionDelay: `${index * 120}ms` }}
      className={`reveal spot rounded-2xl border border-white/10 p-6 backdrop-blur-md transition hover:border-violet/60 ${seen ? 'in' : ''}`}>
      <div className="flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue to-violet text-ink"><Icon size={22} /></span>
        <span className="font-mono text-xs text-mist">{String(index + 1).padStart(2, '0')} / {String(Object.keys(skills).length).padStart(2, '0')}</span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold">{group}</h3>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {items.map((s, i) => (
          <li key={s} style={{ transitionDelay: `${index * 120 + i * 70}ms` }}
            className={`reveal flex items-center gap-2 rounded-full border border-white/10 bg-ink/60 px-3.5 py-1.5 text-sm transition hover:border-blue hover:text-white ${seen ? 'in' : ''}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />{s}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <p className="-mt-4 mb-8 max-w-xl text-mist">The tools and concepts I use today, growing with every project.</p>
      <div className="grid gap-6 lg:grid-cols-3">
        {Object.entries(skills).map(([g, items], i) => <SkillCard key={g} group={g} items={items} index={i} />)}
      </div>
      <div className="mt-10 overflow-hidden rounded-full border border-white/10 bg-white/[0.03] py-3 backdrop-blur" aria-label="Currently exploring">
        <div className="marquee-track" aria-hidden="true">
          {[...exploring, ...exploring, ...exploring, ...exploring].map((t, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 whitespace-nowrap font-mono text-sm text-mist">
              <span className="text-violet">&gt;</span>exploring: {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
