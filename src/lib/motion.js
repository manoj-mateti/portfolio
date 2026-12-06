export const EASE = [0.22, 1, 0.36, 1]

// Staggered entrance used on first load. Skipped for visitors who prefer reduced motion.
export const rise = (delay, reduce, ready = true) => reduce ? {} : {
  initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
  animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 28, filter: 'blur(8px)' },
  transition: { duration: 0.7, delay, ease: EASE },
}
