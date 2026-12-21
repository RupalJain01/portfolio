import { achievements } from '../data'
import { Section } from './ui'

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements and activities">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(achievements).map(([group, items]) => (
          <div key={group} className="card">
            <h3 className="font-display text-lg font-semibold">{group}</h3>
            {items.length === 0 && <p className="mt-2 text-sm text-mist">Nothing added yet.</p>}
            <ul className="mt-3 space-y-3 text-sm">
              {items.map((i) => (
                <li key={i.title}>
                  {i.link ? <a className="underline" href={i.link} target="_blank" rel="noreferrer">{i.title}</a> : i.title}
                  <span className="block text-mist">{i.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
