import { skills } from '../data'
import { Section } from './ui'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="divide-y divide-white/10 border-y border-white/10">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="grid gap-4 py-6 md:grid-cols-[14rem_1fr]">
            <h3 className="font-display text-xl font-semibold">{group}</h3>
            <ul className="flex flex-wrap gap-3">
              {items.map((s) => <li key={s} className="rounded-lg border border-white/10 bg-panel px-4 py-2 text-sm transition hover:border-blue">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
