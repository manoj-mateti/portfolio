import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { LuArrowUpRight } from 'react-icons/lu'
import { hash } from '../../lib/hash.js'
import { Pill } from '../../components/ui/index.js'

// forwardRef: AnimatePresence (popLayout) needs a ref to the root element to measure it while it exits.
export const ProjectCard = forwardRef(function ProjectCard({ p, i }, ref) {
  const [open, setOpen] = useState(false)
  const h = hash(p.title)
  const hue = h % 360
  return (
    <motion.article ref={ref} layout data-cursor="View" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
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
})
