import { GraduationCap } from 'lucide-react'
import { profile } from '../data'
import { Section } from './ui'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 leading-8 text-mist">
          <p>My Computer Science journey is about understanding how things work, then trying to build them myself. Programming and technology keep me curious, especially where software meets AI and machine learning.</p>
          <p>Coursework gives me the foundation. I want to go beyond it by practising problem solving, experimenting with ideas and turning what I learn into projects.</p>
          <p>My long-term goal is to become a skilled software developer who writes clear, reliable code and keeps learning.</p>
        </div>
        <div className="card self-start border-l-4 border-l-blue">
          <GraduationCap className="text-blue" />
          <h3 className="mt-4 font-display text-xl font-semibold">B.Tech in Computer Science (AI & ML)</h3>
          <p className="mt-2 text-mist">2nd year</p>
          {profile.university && <p className="text-mist">{profile.university}</p>}
          {profile.years && <p className="text-mist">{profile.years}</p>}
        </div>
      </div>
    </Section>
  )
}
