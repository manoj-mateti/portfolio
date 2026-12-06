import { useEffect, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { Card } from '../../components/ui/index.js'
import { profile } from '../../data.js'

function useGithub(user) {
  const [d, setD] = useState(null)
  useEffect(() => {
    const ctl = new AbortController()
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { signal: ctl.signal })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(repos => {
        const langs = {}
        repos.forEach(r => r.language && (langs[r.language] = (langs[r.language] || 0) + 1))
        setD({ count: repos.length, langs: Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 5), recent: repos.slice(0, 3) })
      }).catch(() => {})
    return () => ctl.abort()
  }, [user])
  return d
}
const LANG_COLORS = ['#facc15', '#3b82f6', '#8b5cf6', '#06b6d4', '#f97316']
const ago = iso => { const d = Math.max(0, Math.round((Date.now() - new Date(iso)) / 864e5)); return d < 1 ? 'today' : d < 60 ? `${d}d ago` : `${Math.round(d / 30)}mo ago` }

export function GithubStrip() {
  const user = profile.links.github.replace(/\/+$/, '').split('/').pop()
  const g = useGithub(user)
  if (!g || g.count === 0) return null
  const total = g.langs.reduce((a, [, n]) => a + n, 0)
  return (
    <Card className="mb-8 !p-5 sm:!p-6">
      <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_1fr]">
        <div className="flex items-center gap-4">
          <span className="relative grid h-12 w-12 place-items-center rounded-xl border border-line bg-card2"><FaGithub size={22} aria-hidden />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[var(--surface)]" /></span>
          <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted">Live from GitHub</p>
            <p className="font-display text-2xl font-semibold">{g.count} <span className="text-base font-normal text-muted">public repos</span></p></div>
        </div>
        <div>
          <div className="flex h-2 overflow-hidden rounded-full bg-line">
            {g.langs.map(([l, n], i) => <span key={l} style={{ width: `${(n / total) * 100}%`, background: LANG_COLORS[i] }} />)}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {g.langs.map(([l, n], i) => <span key={l} className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[i] }} />{l} <span className="text-subtle">{n}</span></span>)}
          </p>
        </div>
        <ul className="space-y-1.5 font-mono text-sm">
          {g.recent.map(r => (
            <li key={r.id} className="flex items-center justify-between gap-4">
              <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 hover:text-accent"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent2" /><span className="truncate">{r.name}</span><span className="sr-only">(opens in a new tab)</span></a>
              <span className="shrink-0 text-xs text-muted">pushed {ago(r.pushed_at)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
