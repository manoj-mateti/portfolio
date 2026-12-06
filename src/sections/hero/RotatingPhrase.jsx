import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { phrases as PHRASES } from '../../data.js'

export function RotatingPhrase() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI(n => (n + 1) % PHRASES.length), 2600)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span className="relative inline-block whitespace-nowrap align-bottom">
      <AnimatePresence mode="wait">
        <motion.span key={PHRASES[i]} initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }} transition={{ duration: 0.35 }}
          className="inline-block bg-gradient-to-r from-accent to-accent2 bg-clip-text font-semibold text-transparent">
          {PHRASES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
