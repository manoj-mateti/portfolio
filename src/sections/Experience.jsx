import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section, SectionHead, Card, Pill } from '../components/ui/index.js'
import { profile, experience } from '../data.js'

const T0 = 2023.3, T1 = 2027, TICKS = [2024, 2025, 2026, 2027]
const NOW = (() => { const d = new Date(); return d.getFullYear() + d.getMonth() / 12 })()
const pct = t => `${Math.max(0, Math.min(100, ((t - T0) / (T1 - T0)) * 100))}%`
const dur = (a, b) => { const m = Math.max(1, Math.round((b - a) * 12)); return m >= 12 ? `${Math.floor(m / 12)}y${m % 12 ? ` ${m % 12}m` : ''}` : `${m}m` }

export function Experience() {
  // Flatten companies and their child roles into timeline rows.
  const rows = useMemo(() => experience.flatMap(c => [
    { ...c, kind: 'parent', key: c.company, name: c.company, sub: `${c.role} \u00B7 ${c.period}`, parent: c },
    ...c.children.map(k => ({ ...k, kind: 'child', key: c.company + k.name, color: c.color, sub: k.when, parent: c, summary: k.text, tags: k.tags ?? c.tags.slice(0, 5), place: c.place, period: k.when, metrics: k.metrics ?? [], bullets: k.bullets ?? [], children: [] })),
  ]), [])
  const [sel, setSel] = useState(0)
  const e = rows[sel]
  const total = dur(Math.min(...experience.map(x => x.start)), NOW)
  return (
    <Section id="experience">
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
              {e.kind === 'child' && <p className="text-sm text-muted">Select <span className="text-fg">{e.parent.company}</span> above for highlights across both roles.</p>}
            </div>
          </motion.div>
        </AnimatePresence>
      </Card>
    </Section>
  )
}
