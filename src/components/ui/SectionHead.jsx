import { useContext } from 'react'
import { motion } from 'framer-motion'
import { SectionContext } from './Section.jsx'

export function SectionHead({ eyebrow, title, children }) {
  const id = useContext(SectionContext)
  return (
    <div className="mb-12 max-w-2xl">
      <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
        <span className="h-px w-8 bg-accent/60" />{eyebrow}
      </motion.p>
      <motion.h2 id={id ? `${id}-title` : undefined} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
        className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</motion.h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </div>
  )
}
