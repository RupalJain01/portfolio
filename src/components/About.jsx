import { GraduationCap, Compass, Hammer, Target } from 'lucide-react'
import { profile } from '../data'
import { Section, Reveal } from './ui'

const points = [
  { icon: Compass, title: 'My journey', text: 'My Computer Science journey is about understanding how things work, then building them myself. Programming and technology keep me curious, especially where software meets AI and machine learning.' },
  { icon: Hammer, title: 'Beyond academics', text: 'Coursework gives me the foundation. I go further by practising problem solving, experimenting with ideas and turning what I learn into projects.' },
  { icon: Target, title: 'Where I am headed', text: 'My long-term goal is to become a skilled software developer who writes clear, reliable code and keeps learning.' },
]

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid gap-5">
          {points.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="glass flex gap-5 rounded-2xl p-6 transition hover:border-blue/60">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue/15 text-blue"><Icon size={20} /></span>
                <div><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-1 leading-7 text-mist">{text}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150} className="self-start">
          <div className="rounded-2xl bg-gradient-to-br from-blue to-violet p-[1.5px]">
            <div className="rounded-2xl bg-panel p-7">
              <GraduationCap className="text-violet" size={28} />
              <p className="mt-5 font-mono text-xs uppercase tracking-widest text-mist">Education</p>
              <h3 className="mt-2 font-display text-xl font-semibold">B.Tech in Computer Science (AI & ML)</h3>
              <p className="mt-3 text-mist">2nd year</p>
              {profile.university && <p className="text-mist">{profile.university}</p>}
              {profile.years && <p className="text-mist">{profile.years}</p>}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
