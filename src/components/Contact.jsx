import { useState } from 'react'
import { Mail, Github, Linkedin, ArrowUpRight, Send } from 'lucide-react'
import { profile } from '../data'
import { Section, Reveal } from './ui'

const rows = [
  { icon: Mail, label: 'Email', value: profile.email, href: profile.email && `mailto:${profile.email}` },
  { icon: Github, label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedin.replace('https://', ''), href: profile.linkedin },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = `${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <Section id="contact" title="Let's connect">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="text-xl leading-8">Have an internship, a project or an idea to talk about? <span className="text-violet">I'd love to hear from you.</span></p>
          <p className="glass mt-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-mist"><span className="h-2 w-2 animate-pulse rounded-full bg-blue" />Open to internships, projects and collaboration</p>
          <ul className="mt-8 space-y-3">
            {rows.map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue/15 text-blue"><Icon size={18} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-xs uppercase tracking-widest text-mist">{label}</span><span className="block truncate">{value || 'Coming soon'}</span></span>
                  {href && <ArrowUpRight size={18} className="text-mist transition group-hover:text-white" />}
                </>
              )
              const cls = 'glass group flex items-center gap-4 rounded-2xl p-4 transition'
              return <li key={label}>{href
                ? <a className={`${cls} hover:border-violet/60`} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{body}</a>
                : <div className={`${cls} opacity-60`}>{body}</div>}</li>
            })}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <form onSubmit={send} className="rounded-2xl bg-gradient-to-br from-blue/60 to-violet/60 p-[1.5px]">
            <div className="space-y-4 rounded-2xl bg-panel p-7">
              <label className="block text-sm">Name<input name="name" required autoComplete="name" className="field" /></label>
              <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className="field" /></label>
              <label className="block text-sm">Message<textarea name="message" rows="5" required className="field" /></label>
              <button disabled={!profile.email} className={`btn primary ${profile.email ? '' : 'off'}`}><Send size={16} />Open email draft</button>
              {!profile.email && <p className="text-sm text-mist">The form will work once an email address is added.</p>}
              {sent && <p role="status" className="text-sm text-violet">Opening your email app to send the message…</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
