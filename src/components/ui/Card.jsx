import { motion } from 'framer-motion'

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
