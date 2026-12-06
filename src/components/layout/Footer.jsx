import { profile } from '../../data.js'

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-muted">
      {'©'} {new Date().getFullYear()} {profile.name} {'·'} <a className="hover:text-fg" href={profile.links.github}>GitHub</a> {'·'} <a className="hover:text-fg" href={profile.links.linkedin}>LinkedIn</a>
    </footer>
  )
}
