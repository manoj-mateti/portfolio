import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section, SectionHead } from '../../components/ui/index.js'
import { GithubStrip } from './GithubStrip.jsx'
import { ProjectCard } from './ProjectCard.jsx'
import { projects } from '../../data.js'

export function Projects() {
  const cats = useMemo(() => ['All', ...new Set(projects.map(p => p.cat))], [])
  const [cat, setCat] = useState('All')
  const list = projects.filter(p => cat === 'All' || p.cat === cat)
  return (
    <Section id="projects">
      <SectionHead eyebrow="Selected work" title={<>Things I{'\u2019'}ve <span className="text-gradient">built</span>.</>}>
        Web apps, AI agents and tooling. Open any card for the details.
      </SectionHead>
      <GithubStrip />
      {cats.length > 2 && (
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
      )}
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">{list.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}</AnimatePresence>
      </motion.div>
    </Section>
  )
}
