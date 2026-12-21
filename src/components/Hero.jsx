import { Download } from 'lucide-react'
import { profile } from '../data'
import { LinkButton, Socials } from './ui'

export default function Hero() {
  return (
    <div id="home" className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
      <div>
        <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">Hi, I'm {profile.name}.</h1>
        <p className="mt-6 text-xl text-violet">Building my skills, turning ideas into code, and creating meaningful digital experiences.</p>
        <p className="mt-4 max-w-xl leading-7 text-mist">I'm a Computer Science student passionate about programming, problem-solving and exploring the world of AI and technology. I enjoy learning new concepts and applying them through practical projects.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn primary" href="#projects">View My Projects</a>
          <LinkButton href={profile.resume} download><Download size={16} />Download Resume</LinkButton>
          <a className="btn ghost" href="#contact">Contact Me</a>
        </div>
        <div className="mt-6"><Socials /></div>
      </div>
      <figure className="mx-auto w-full max-w-xs overflow-hidden rounded-t-full rounded-b-3xl border border-violet/40 bg-gradient-to-b from-blue/25 to-panel">
        {profile.photo
          ? <img src={profile.photo} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
          : <div role="img" aria-label="Profile photo placeholder" className="grid aspect-[4/5] place-items-center font-display text-7xl font-extrabold">RJ</div>}
        <figcaption className="bg-white/5 p-4 text-center text-sm text-mist backdrop-blur">2nd year, B.Tech CSE (AI & ML)</figcaption>
      </figure>
    </div>
  )
}
