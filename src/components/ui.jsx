import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data'

export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
    <h2 className="mb-8 font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
    {children}
  </section>
)

export const LinkButton = ({ href, children, className = 'ghost', ...rest }) =>
  href ? (
    <a className={`btn ${className}`} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} {...rest}>{children}</a>
  ) : (
    <span className={`btn ${className} off`} aria-disabled="true" title="Coming soon">{children}</span>
  )

export const Socials = () => (
  <div className="flex gap-3">
    <LinkButton href={profile.github} aria-label="GitHub"><Github size={18} /></LinkButton>
    <LinkButton href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={18} /></LinkButton>
    <LinkButton href={profile.email && `mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></LinkButton>
  </div>
)
