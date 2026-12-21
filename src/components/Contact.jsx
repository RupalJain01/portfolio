import { profile } from '../data'
import { Section, Socials } from './ui'

const field = 'mt-1 w-full rounded-lg border border-white/15 bg-ink p-3 focus:border-blue'

export default function Contact() {
  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = `${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(body)}`
  }
  return (
    <Section id="contact" title="Contact me">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-6 text-mist">Have an internship, project or idea to discuss? Get in touch.</p>
          {profile.email && <p className="mb-4">{profile.email}</p>}
          <Socials />
        </div>
        <form onSubmit={send} className="card space-y-4">
          <label className="block text-sm">Name<input name="name" required autoComplete="name" className={field} /></label>
          <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
          <label className="block text-sm">Message<textarea name="message" rows="4" required className={field} /></label>
          <button disabled={!profile.email} className={`btn primary ${profile.email ? '' : 'off'}`}>Open email draft</button>
          {!profile.email && <p className="text-sm text-mist">The form will open once an email address is added.</p>}
        </form>
      </div>
    </Section>
  )
}
