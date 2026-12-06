import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { profile } from './data.js'

const EASE = [0.22, 1, 0.36, 1]
const initialsOf = n => { const p = n.trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() }

// Full-screen intro: badge springs in, name reveals letter by letter, a line fills, then the panel slides up.
// Render it inside <AnimatePresence> so the exit animation plays.
export default function Intro({ onDone }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(onDone, 1450)
    return () => { document.body.style.overflow = ''; clearTimeout(t) }
  }, [onDone])

  return (
    <motion.div aria-hidden className="fixed inset-0 z-[98] grid place-items-center bg-bg"
      exit={{ y: '-100%' }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
      <div className="flex flex-col items-center gap-7">
        <motion.span initial={{ scale: 0.5, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-accent via-accent2 to-accent3 font-display text-xl font-bold text-white">
          {initialsOf(profile.name)}
        </motion.span>
        <span className="block overflow-hidden font-display text-xl font-semibold tracking-tight sm:text-2xl">
          <span className="inline-block">
            {Array.from(profile.name).map((ch, i) => (
              <motion.span key={i} className="inline-block" initial={{ y: '115%' }} animate={{ y: '0%' }}
                transition={{ duration: 0.7, delay: 0.25 + i * 0.022, ease: EASE }}>
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            ))}
          </span>
        </span>
        <span className="relative block h-px w-44 overflow-hidden rounded-full bg-line">
          <motion.span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent via-accent2 to-accent3"
            initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.15, delay: 0.15, ease: 'easeInOut' }} />
        </span>
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="absolute bottom-8 font-mono text-[11px] uppercase tracking-[0.25em] text-subtle">
        Portfolio {'·'} {new Date().getFullYear()}
      </motion.p>
    </motion.div>
  )
}
