import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LuCheck, LuMail } from 'react-icons/lu'
import { Section, SectionHead, Card } from '../components/ui/index.js'
import { profile, fitNeeds } from '../data.js'

export function FitFinder() {
  const [picked, setPicked] = useState(fitNeeds.slice(0, 3).map(n => n.id))
  const toggle = id => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  const fired = fitNeeds.filter(n => picked.includes(n.id))
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent('Role match')}&body=${encodeURIComponent(`Hi ${profile.name.split(' ')[0]},\n\nMy team is looking for: ${fired.map(f => f.label).join(', ')}.\n\n`)}`
  return (
    <Section id="fit">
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
    </Section>
  )
}
