import { motion } from 'framer-motion'

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="mb-12 max-w-2xl">
      <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
        <span className="h-px w-8 bg-accent/60" />{eyebrow}
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
        className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</motion.h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </div>
  )
}

// Bento card with a soft glow that follows the pointer.
export function Card({ className = '', delay = 0, children }) {
  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    e.currentTarget.style.setProperty('--spot', '1')
  }
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={onMove} onPointerLeave={e => e.currentTarget.style.setProperty('--spot', '0')}
      className={`spotlight relative overflow-hidden rounded-2xl border border-line bg-card p-5 sm:p-6 ${className}`}>
      {children}
    </motion.div>
  )
}

export const Pill = ({ children, className = '' }) => (
  <span className={`rounded-full border border-line bg-card2 px-3 py-1 text-sm text-muted ${className}`}>{children}</span>
)
