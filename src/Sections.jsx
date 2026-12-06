import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { LuArrowRight, LuArrowUpRight, LuBot, LuCheck, LuCode, LuCopy, LuDatabase, LuMail, LuMonitor, LuSend, LuWrench } from 'react-icons/lu'
import { SectionHead, Card, Pill } from './ui.jsx'
import { profile, experience, projects, skillGroups, fitNeeds } from './data.js'

const wrap = 'relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28'
const ICONS = { code: LuCode, monitor: LuMonitor, database: LuDatabase, bot: LuBot, wrench: LuWrench }

/* ───────────────────────── Experience: career as a trace ───────────────────────── */
const T0 = 2023.3, T1 = 2027, TICKS = [2024, 2025, 2026, 2027]
const NOW = (() => { const d = new Date(); return d.getFullYear() + d.getMonth() / 12 })()
const pct = t => `${Math.max(0, Math.min(100, ((t - T0) / (T1 - T0)) * 100))}%`
const dur = (a, b) => { const m = Math.max(1, Math.round((b - a) * 12)); return m >= 12 ? `${Math.floor(m / 12)}y${m % 12 ? ` ${m % 12}m` : ''}` : `${m}m` }

export function Experience() {
  // Flatten companies and their child roles into timeline rows.
  const rows = useMemo(() => experience.flatMap(c => [
    { ...c, kind: 'parent', key: c.company, name: c.company, sub: `${c.role} \u00B7 ${c.period}`, parent: c },
    ...c.children.map(k => ({ ...k, kind: 'child', key: c.company + k.name, color: c.color, sub: k.when, parent: c, summary: k.text, tags: c.tags.slice(0, 5), place: c.place, period: k.when, metrics: [], bullets: [], children: [] })),
  ]), [])
  const [sel, setSel] = useState(0)
  const e = rows[sel]
  const total = dur(Math.min(...experience.map(x => x.start)), NOW)
  return (
    <section id="experience" aria-labelledby="exp-title" className={wrap}>
      <SectionHead eyebrow="Experience" title={<>My career, as a <span className="text-gradient">distributed trace</span>.</>}>
        Each role is a span, and a promotion inside a company is a child span. Pick one to see its attributes, metrics and events.
      </SectionHead>

      <Card className="!p-0">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-line px-5 py-3 font-mono text-[11px] text-muted">
          <span><span className="text-accent">trace</span> career.{profile.name.split(' ')[0].toLowerCase()}</span>
          <span>spans: {rows.length}</span>
          <span>duration: {total}</span>
          <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />status: OK</span>
        </div>
        <div className="grid grid-cols-[1fr] border-b border-line font-mono text-[11px] text-muted md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <span className="px-5 py-3">span</span>
          <div className="relative hidden h-9 md:block">
            {TICKS.map(y => <span key={y} className={`absolute top-3 ${y === T1 ? '-translate-x-full pr-2' : '-translate-x-1/2'}`} style={{ left: pct(y) }}>{y}</span>)}
          </div>
        </div>
        {rows.map((x, i) => {
          const end = x.end ?? NOW
          const child = x.kind === 'child'
          return (
            <button key={x.key} onClick={() => setSel(i)} aria-pressed={sel === i}
              className={`grid w-full grid-cols-[1fr] border-b border-line text-left transition-colors md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${sel === i ? 'bg-card2' : 'hover:bg-card2/60'}`}>
              <div className={`py-4 pr-5 ${child ? 'pl-10' : 'pl-5'}`}>
                <p className="flex items-center gap-2 font-display text-[15px] font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ background: x.color }} />{x.name}
                  {x.end == null && !child && <span className="rounded-md bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-accent">CURRENT</span>}
                </p>
                <p className="mt-1 pl-4 text-xs text-muted">{child ? x.role : x.sub} {child && <span>{'\u00B7'} {x.sub}</span>} <span className="md:hidden">{'\u00B7'} {dur(x.start, end)}</span></p>
              </div>
              <div className="relative hidden md:block">
                {TICKS.map(y => <span key={y} className="absolute inset-y-4 w-px bg-line" style={{ left: pct(y) }} />)}
                <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute top-1/2 flex h-6 -translate-y-1/2 origin-left items-center rounded-md px-2 font-mono text-[10px] font-semibold text-white ${sel === i ? 'ring-2 ring-white/30' : ''}`}
                  style={{ left: pct(x.start), width: `calc(${pct(end)} - ${pct(x.start)})`, minWidth: 14,
                    background: x.end == null ? `repeating-linear-gradient(-45deg, ${x.color}, ${x.color} 6px, ${x.color}99 6px, ${x.color}99 12px)` : `linear-gradient(90deg, ${x.color}, ${x.color}bb)` }}>
                  {x.end == null ? 'now \u2192' : dur(x.start, end)}
                </motion.span>
              </div>
            </button>
          )
        })}
        <AnimatePresence mode="wait">
          <motion.div key={e.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="grid gap-8 p-5 sm:p-7 lg:grid-cols-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
                <span>{e.period}</span><span className="normal-case tracking-normal text-muted">{e.place}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{e.role} {'\u00B7'} {e.kind === 'child' ? e.parent.company : e.company}</h3>
              <p className="mt-3 leading-relaxed text-muted">{e.summary}</p>
              {e.metrics.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {e.metrics.map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-line bg-card2 px-4 py-3">
                      <p className="font-mono text-[10px] text-subtle">{k}</p>
                      <p className="mt-1 font-display text-xl font-semibold">{v}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-2">{e.tags.map(t => <Pill key={t}>{t}</Pill>)}</div>
            </div>
            <div>
              {e.children.length > 0 && <>
                <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">child spans ({e.children.length})</p>
                <div className="mt-3 space-y-3">
                  {e.children.map(c => (
                    <div key={c.name} className="rounded-xl border border-line bg-card2 p-4">
                      <p className="flex flex-wrap items-baseline gap-x-3 font-display font-semibold">
                        <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: e.color }} />{c.name}</span>
                        <span className="font-mono text-[10px] font-normal text-subtle">{c.when}</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                    </div>
                  ))}
                </div>
              </>}
              {e.bullets.length > 0 && <>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-subtle">events</p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  {e.bullets.map(b => <li key={b} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent2" />{b}</li>)}
                </ul>
              </>}
              {e.kind === 'child' && <p className="text-sm text-muted">Select <span className="text-fg">{e.parent.company}</span> above for the full list of achievements across both roles.</p>}
            </div>
          </motion.div>
        </AnimatePresence>
      </Card>
    </section>
  )
}

/* ───────────────────────── Projects ───────────────────────── */
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)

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

function GithubStrip() {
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

function ProjectCard({ p, i }) {
  const [open, setOpen] = useState(false)
  const h = hash(p.title)
  const hue = h % 360
  return (
    <motion.article layout data-cursor="View" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: 0.05 * (i % 2), ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card">
      <div className="relative h-52 overflow-hidden" style={{ background: `radial-gradient(120% 90% at ${20 + (h % 60)}% 0%, hsl(${hue} 70% 55% / .45), transparent 60%), linear-gradient(160deg, hsl(${(hue + 50) % 360} 60% 40% / .35), transparent)` }}>
        <div className="absolute inset-0 grid-bg opacity-40" />
        <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-sm font-semibold text-white backdrop-blur">{p.badge}</span>
        <span aria-hidden className="absolute bottom-3 right-5 font-display text-7xl font-bold text-white/15">{String(i + 1).padStart(2, '0')}</span>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--surface)] to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-2 font-medium text-accent">{p.tagline}</p>
        <p className="mt-3 leading-relaxed text-muted">{p.blurb}</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-3 list-disc space-y-1 overflow-hidden pl-5 text-sm text-muted">
              {p.points.map(b => <li key={b}>{b}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
        <div className="mt-4 flex flex-wrap gap-2">{p.tags.map(t => <Pill key={t}>{t}</Pill>)}</div>
        <div className="mt-auto flex items-center gap-3 pt-6">
          {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-4 py-2 text-sm font-medium hover:border-accent"><FaGithub aria-hidden /> Code<span className="sr-only"> for {p.title} (opens in a new tab)</span></a>}
          {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-4 py-2 text-sm font-medium hover:border-accent"><LuArrowUpRight aria-hidden /> Live<span className="sr-only"> demo of {p.title} (opens in a new tab)</span></a>}
          <button onClick={() => setOpen(o => !o)} aria-expanded={open} className="ml-auto text-sm text-muted hover:text-fg">{open ? 'Less' : 'Details'} {open ? '\u2191' : '\u2192'}</button>
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const cats = useMemo(() => ['All', ...new Set(projects.map(p => p.cat))], [])
  const [cat, setCat] = useState('All')
  const list = projects.filter(p => cat === 'All' || p.cat === cat)
  return (
    <section id="projects" aria-labelledby="projects-title" className={wrap}>
      <SectionHead eyebrow="Selected work" title={<>Things I{'\u2019'}ve <span className="text-gradient">built</span>.</>}>
        Web apps, AI agents and tooling. Open any card for the details.
      </SectionHead>
      <GithubStrip />
      <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {cats.map(c => {
          const n = c === 'All' ? projects.length : projects.filter(p => p.cat === c).length
          const on = cat === c
          return (
            <button key={c} role="tab" aria-selected={on} onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2.5 text-[15px] font-medium transition-colors ${on ? 'border-transparent bg-fg text-bg' : 'border-line bg-card text-muted hover:text-fg'}`}>
              {c} <span className="ml-1 text-xs opacity-60">{n}</span>
            </button>
          )
        })}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">{list.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}</AnimatePresence>
      </motion.div>
    </section>
  )
}

/* ───────────────────────── Skills: bubble field + cluster cards ───────────────────────── */
const CENTERS = { lang: [14, 28], front: [46, 24], back: [82, 28], tools: [18, 74], concepts: [52, 72], cs: [86, 74] }

function Bubbles({ cluster }) {
  const box = useRef(null)
  const els = useRef([])
  const [shown, setShown] = useState(false)
  const items = useMemo(() => skillGroups.flatMap(g => g.items.map((name, i) => {
    const a = (i / g.items.length) * Math.PI * 2 + hash(g.id) % 6
    const r = g.items.length === 1 ? 0 : 34 + g.items.length * 6
    const size = Math.min(96, Math.max(64, 34 + name.length * 5.5))
    return { name, g, dx: Math.cos(a) * r, dy: Math.sin(a) * r, size, rad: size / 2 }
  })), [])
  const clusterRef = useRef(cluster)
  clusterRef.current = cluster
  const stRef = useRef(null)
  // Picking a cluster shakes the field first, then everything springs back into its group.
  useEffect(() => { stRef.current?.forEach(s => { s.vx += (Math.random() - 0.5) * 3.5; s.vy += (Math.random() - 0.5) * 3.5 }) }, [cluster])

  useEffect(() => {
    const el = box.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = el.clientWidth, H = el.clientHeight
    // Start jumbled around the middle; once the section scrolls into view the bubbles spring into their groups.
    const st = items.map(it => {
      if (reduce) { const c = CENTERS[it.g.id]; return { x: c[0] / 100 * W + it.dx, y: c[1] / 100 * H + it.dy, vx: 0, vy: 0 } }
      return { x: W / 2 + (Math.random() - 0.5) * W * 0.6, y: H / 2 + (Math.random() - 0.5) * H * 0.6, vx: 0, vy: 0 }
    })
    stRef.current = st
    let t0 = 0   // when the section first became visible
    const ptr = { x: -999, y: -999, on: false }
    let drag = null, visible = true, raf = 0, last = performance.now()
    const ro = new ResizeObserver(() => { W = el.clientWidth; H = el.clientHeight })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (e.isIntersecting) { setShown(true); t0 = t0 || performance.now() } })
    io.observe(el)

    const draw = () => items.forEach((it, i) => { const n = els.current[i]; if (n) n.style.transform = `translate3d(${st[i].x - it.rad}px,${st[i].y - it.rad}px,0)` })

    const tick = now => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(2, (now - last) / 16.67); last = now
      if (!visible) return
      const t = now / 1000
      const hold = !t0 || now - t0 < 250   // let the jumble be seen before the groups form
      const intro = t0 && now - t0 < 8000     // first grouping: weaker pull, heavier damping, eased in so it glides
      const ease = intro ? Math.min(1, Math.max(0, (now - t0 - 250) / 500)) : 1
      items.forEach((it, i) => {
        const s = st[i]
        if (drag && drag.i === i) return
        const c = CENTERS[it.g.id]
        const hx = c[0] / 100 * W + it.dx, hy = c[1] / 100 * H + it.dy
        // gentle pull toward the cluster plus a slow ambient drift so the field never sits still
        const pull = hold ? 0 : (intro ? 0.0021 : 0.0021) * ease
        s.vx += (hx - s.x) * pull * dt + Math.sin(t * 0.7 + i * 1.7) * (hold ? 0.03 : 0.012) * dt
        s.vy += (hy - s.y) * pull * dt + Math.cos(t * 0.6 + i * 2.3) * (hold ? 0.03 : 0.012) * dt
        if (ptr.on) {
          const dx = s.x - ptr.x, dy = s.y - ptr.y, d = Math.hypot(dx, dy) || 1, R = it.rad + 90
          if (d < R) { const f = (1 - d / R) * 1.1 * dt; s.vx += (dx / d) * f; s.vy += (dy / d) * f }
        }
      })
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = st[i], b = st[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, min = items[i].rad + items[j].rad + 3
        if (d < min) {
          const o = (min - d) / 2, nx = dx / d, ny = dy / d
          const ad = drag && drag.i === i, bd = drag && drag.i === j
          if (!ad) { a.x -= nx * o * (bd ? 2 : 1); a.y -= ny * o * (bd ? 2 : 1); a.vx -= nx * o * 0.05; a.vy -= ny * o * 0.05 }
          if (!bd) { b.x += nx * o * (ad ? 2 : 1); b.y += ny * o * (ad ? 2 : 1); b.vx += nx * o * 0.05; b.vy += ny * o * 0.05 }
        }
      }
      items.forEach((it, i) => {
        const s = st[i]
        if (!(drag && drag.i === i)) { const damp = Math.pow(t0 && performance.now() - t0 < 8000 ? 0.95 : 0.95, dt); s.vx *= damp; s.vy *= damp; s.x += s.vx * dt; s.y += s.vy * dt }
        if (s.x < it.rad) { s.x = it.rad; s.vx = Math.abs(s.vx) * 0.6 }
        if (s.x > W - it.rad) { s.x = W - it.rad; s.vx = -Math.abs(s.vx) * 0.6 }
        if (s.y < it.rad) { s.y = it.rad; s.vy = Math.abs(s.vy) * 0.6 }
        if (s.y > H - it.rad) { s.y = H - it.rad; s.vy = -Math.abs(s.vy) * 0.6 }
      })
      draw()
    }
    draw()
    if (!reduce) raf = requestAnimationFrame(tick)

    const pos = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const onMove = e => {
      const [x, y] = pos(e); ptr.x = x; ptr.y = y; ptr.on = !drag
      if (drag) {
        const s = st[drag.i], it = items[drag.i]
        s.vx = (x - drag.ox - s.x) / 2; s.vy = (y - drag.oy - s.y) / 2   // becomes the fling velocity on release
        s.x = Math.max(it.rad, Math.min(W - it.rad, x - drag.ox)); s.y = Math.max(it.rad, Math.min(H - it.rad, y - drag.oy))
        if (reduce) draw()
      }
    }
    const onLeave = () => { ptr.on = false; ptr.x = ptr.y = -999 }
    const onDown = e => {
      const n = e.target.closest('[data-i]'); if (!n) return
      const i = +n.dataset.i; if (clusterRef.current !== 'all' && clusterRef.current !== items[i].g.id) return
      const [x, y] = pos(e); drag = { i, ox: x - st[i].x, oy: y - st[i].y }; ptr.on = false
      n.setPointerCapture?.(e.pointerId); el.style.cursor = 'grabbing'
    }
    const onUp = () => { drag = null; el.style.cursor = '' }
    el.addEventListener('pointermove', onMove); el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp) }
  }, [items])

  return (
    <div ref={box} className="relative h-[34rem] touch-pan-y select-none overflow-hidden sm:h-[30rem]">
      {items.map((s, i) => {
        const on = cluster === 'all' || cluster === s.g.id
        return (
          <div key={s.name} ref={n => (els.current[i] = n)} data-i={i} className="absolute left-0 top-0 will-change-transform"
            style={{ width: s.size, height: s.size, cursor: on ? 'grab' : 'default', pointerEvents: on ? 'auto' : 'none', touchAction: on ? 'none' : 'auto' }}>
            <span className="grid h-full w-full place-items-center rounded-full p-1 text-center text-[11px] font-semibold leading-tight transition-[opacity,transform,box-shadow] duration-500 hover:!shadow-[0_0_40px_var(--c)] sm:text-xs"
              style={{ '--c': s.g.color + '88', color: 'var(--fg)', background: `radial-gradient(circle at 35% 30%, ${s.g.color}55, ${s.g.color}22)`, border: `1px solid ${s.g.color}88`, boxShadow: `0 0 28px ${s.g.color}33`,
                opacity: shown ? (on ? 1 : 0.14) : 0, transform: shown ? `scale(${on ? 1 : 0.85})` : 'scale(0.2)', transitionDelay: `${i * 25}ms` }}>
              {s.name}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export function SkillMap() {
  const [cluster, setCluster] = useState('all')
  return (
    <section id="skills" aria-labelledby="skills-title" className={wrap}>
      <SectionHead eyebrow="Toolbox" title={<>The <span className="text-gradient">stack</span> I reach for.</>}>
        Most of my day is React, TypeScript and Redux; I care about performance, accessibility and clean component architecture.
      </SectionHead>
      <Card className="!p-0">
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-4">
          <span className="mr-1 font-mono text-xs text-muted">cluster:</span>
          {[{ id: 'all', name: 'All' }, ...skillGroups].map(g => {
            const on = cluster === g.id
            return (
              <button key={g.id} onClick={() => setCluster(g.id)} aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors ${on ? 'border-transparent bg-fg text-bg' : 'border-line bg-card2 text-muted hover:text-fg'}`}>
                {g.color && <span className="h-2 w-2 rounded-full" style={{ background: g.color }} />}{g.name}
              </button>
            )
          })}
          <span className="ml-auto hidden font-mono text-[11px] text-subtle sm:block">grab {'\u00B7'} fling {'\u00B7'} hover to repel</span>
        </div>
        <Bubbles cluster={cluster} />
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = ICONS[g.icon]
          return (
            <Card key={g.id} delay={0.05 * i}>
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2" style={{ color: g.color }}><Icon size={20} aria-hidden /></span>
                <div className="min-w-0 flex-1"><p className="font-display text-lg font-semibold">{g.name}</p><p className="text-sm text-muted">{g.sub}</p></div>
                <span className="font-mono text-xs text-subtle">{g.items.length}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">{g.items.map(s => <Pill key={s}>{s}</Pill>)}</div>
            </Card>
          )
        })}
        <div className="rounded-2xl border border-dashed border-line p-6">
          <p className="font-display text-lg font-semibold">Always learning</p>
          <p className="mt-3 leading-relaxed text-muted">AI agents, retrieval pipelines and the tooling around them are where my curiosity is right now, alongside frontend system design.</p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */
const handle = u => u.replace(/\/+$/, '').split('/').pop()

export function Contact() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const [topic, setTopic] = useState('Freelance project')
  const submit = e => {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = encodeURIComponent(`${f.get('message')}\n\n\u2014 ${f.get('name')} (${f.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject') || topic)}&body=${body}`
    setStatus('Opening your email app\u2026')
  }
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {} }
  const field = 'mt-2 w-full rounded-xl border border-line bg-card2 px-4 py-3 text-[15px] outline-none placeholder:text-subtle focus:border-accent'
  const req = <span className="text-pink-500"> *</span>
  const links = [[FaGithub, 'GitHub', profile.links.github], [FaLinkedin, 'LinkedIn', profile.links.linkedin], [SiLeetcode, 'LeetCode', profile.links.leetcode]]
  const first = profile.name.split(' ')[0]
  return (
    <section id="contact" aria-labelledby="contact-title" className={wrap}>
      <SectionHead eyebrow="Contact" title={<>Let{'\u2019'}s build something <span className="text-gradient">great</span>.</>}>
        Full-time roles, freelance projects, collaborations, or just to say hello. My inbox is open.
      </SectionHead>
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.55fr]">
        <Card className="!p-7">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Email</p>
            <p className="mt-3 break-all font-display text-xl font-semibold">{profile.email}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-4 py-2 text-sm font-medium hover:border-accent">{copied ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />}{copied ? 'Copied' : 'Copy email'}</button>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-4 py-2 text-sm font-medium hover:border-accent"><LuMail aria-hidden />Open mail app</a>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">Open to</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Freelance projects', 'Full-time roles', 'Collaborations'].map(t => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-3 py-1 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{t}</span>
              ))}
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">Elsewhere</p>
            <div className="mt-3 space-y-3">
              {links.map(([Icon, name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-line bg-card2 px-4 py-3 transition-colors hover:border-accent">
                  <Icon size={18} aria-hidden />
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{name}</span><span className="block truncate text-xs text-muted">{handle(url)}</span></span>
                  <LuArrowUpRight size={14} className="text-muted" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
            <p className="mt-auto pt-8 text-sm leading-relaxed text-muted">Based in {profile.location}. Available for freelance work alongside my full-time role. Usually replies within a day or two.</p>
          </div>
        </Card>

        <Card className="!p-7" delay={0.05}>
          <form onSubmit={submit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Name{req}<input name="name" required placeholder="Your name" className={field} /></label>
              <label className="block text-sm font-medium">Email{req}<input name="email" type="email" required placeholder="you@example.com" className={field} /></label>
            </div>
            <fieldset className="mt-4">
              <legend className="text-sm font-medium">I{'’'}m reaching out about</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Freelance project', 'Full-time role', 'Collaboration', 'Just saying hi'].map(t => (
                  <button type="button" key={t} onClick={() => setTopic(t)} aria-pressed={topic === t}
                    className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${topic === t ? 'border-accent bg-accent/10 text-fg' : 'border-line bg-card2 text-muted hover:text-fg'}`}>{t}</button>
                ))}
              </div>
            </fieldset>
            <label className="mt-4 block text-sm font-medium">Subject<input name="subject" placeholder={'What\u2019s it about?'} className={field} /></label>
            <label className="mt-4 block text-sm font-medium">Message{req}<textarea name="message" rows="6" required placeholder={`Hi ${first}, \u2026`} className={field + ' resize-y'} /></label>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-[15px] font-semibold text-bg shadow-[0_8px_30px_-8px_var(--accent)] transition-transform hover:-translate-y-0.5"><LuSend aria-hidden />Send message</button>
              <a href={`mailto:${profile.email}`} className="text-sm text-muted hover:text-fg">or email me directly</a>
            </div>
            <div id="contact-status" role="status" className="mt-3 text-sm text-muted">{status}</div>
          </form>
        </Card>
      </div>
    </section>
  )
}

/* ───────────────────────── Fit finder ───────────────────────── */
export function FitFinder() {
  const [picked, setPicked] = useState(['frontend', 'ai', 'typescript'])
  const toggle = id => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  const fired = fitNeeds.filter(n => picked.includes(n.id))
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent('Role match')}&body=${encodeURIComponent(`Hi ${profile.name.split(' ')[0]},\n\nMy team is looking for: ${fired.map(f => f.label).join(', ')}.\n\n`)}`
  return (
    <section id="fit" aria-labelledby="fit-title" className={wrap}>
      <SectionHead eyebrow="Hiring?" title={<>Run my <span className="text-gradient">rules engine</span> on your role.</>}>
        Assert what your team needs and watch which rules fire, each one backed by evidence.
      </SectionHead>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.05fr]">
        <Card className="!p-6">
          <p className="font-mono text-[11px] text-muted">insert facts {'\u2192'} working memory</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {fitNeeds.map(n => {
              const on = picked.includes(n.id)
              return (
                <button key={n.id} onClick={() => toggle(n.id)} aria-pressed={on}
                  className={`inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-[15px] font-medium transition-all ${on ? 'border-accent bg-accent/10 text-fg shadow-[0_0_22px_-4px_var(--accent)]' : 'border-line bg-card2 text-muted hover:text-fg'}`}>
                  <span className={`grid h-4 w-4 place-items-center rounded ${on ? 'bg-accent text-white' : 'border border-line'}`}>{on && <LuCheck size={12} aria-hidden />}</span>
                  {n.label}
                </button>
              )
            })}
          </div>
          <pre className="mt-6 overflow-x-auto rounded-xl border border-line bg-card2 p-4 font-mono text-[13px] leading-relaxed" aria-label="Working memory">
            <span className="italic text-subtle">{'// working memory'}</span>{'\n'}
            {picked.length === 0 && <span className="text-subtle">{'// nothing asserted yet'}{'\n'}</span>}
            {picked.map(id => <span key={id}>insert(<span className="text-accent2">new</span> Need(<span className="text-sky-400">"{id}"</span>));{'\n'}</span>)}
            <span className="text-subtle">session.fireAllRules();</span>
          </pre>
        </Card>

        <Card className="flex flex-col !p-0" delay={0.05}>
          <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[11px] text-muted">
            <span>agenda</span><span><span className="text-accent2">{fired.length}</span> / {fitNeeds.length} rules fired</span>
          </div>
          <div className="max-h-[26rem] flex-1 space-y-3 overflow-y-auto p-4" role="status" aria-live="polite">
            <AnimatePresence initial={false}>
              {fired.length === 0 && <p className="p-4 text-sm text-muted">No facts asserted. Pick what your team needs on the left.</p>}
              {fired.map(n => (
                <motion.div key={n.id} layout initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
                  className="rounded-xl border border-line bg-card2 p-4">
                  <div className="flex items-center justify-between font-mono text-[13px]">
                    <span><span className="text-accent">rule</span> "{n.label}"</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-400">{'\u25C7'} fired</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                    {n.evidence.map(e => <li key={e} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />{e}</li>)}
                  </ul>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
            <span className="text-sm">{fired.length >= 3 ? 'Looks like a match.' : fired.length ? 'Add a few more needs.' : 'Waiting for facts\u2026'}</span>
            <a href={mail} className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-bg"><LuMail aria-hidden />Send me this match</a>
          </div>
        </Card>
      </div>
    </section>
  )
}
