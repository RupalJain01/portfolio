import { profile } from '../data'
import { Socials } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-10 text-sm text-mist">
        <Socials />
        <p>Designed & Built by {profile.name}</p>
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
