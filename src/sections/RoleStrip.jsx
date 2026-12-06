import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from 'framer-motion'

const wrapRange = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min }

// Big band of role phrases between the hero and About. It drifts on its own, speeds up while you scroll,
// Always scrolls left. Static for visitors who prefer reduced motion.
export function RoleStrip({ items, baseVelocity = -1.1 }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const boost = useTransform(smooth, [0, 1000], [0, 1.5], { clamp: false })

  useAnimationFrame((_, delta) => {
    if (reduce) return
    // Always drifts left (negative velocity); scrolling in either direction only speeds it up.
    const move = baseVelocity * (delta / 1000)
    base.set(base.get() + move * (1 + Math.abs(boost.get())))
  })

  const x = useTransform(base, v => `${wrapRange(-25, 0, v)}%`)
  const copy = k => items.map((t, i) => (
    <span key={`${k}-${i}`} className="inline-flex items-center">
      <span className={i % 2 ? 'text-outline' : 'text-fg/75'}>{t}</span>
      <span className="mx-6 text-[0.4em] text-accent sm:mx-9">{'\u2726'}</span>
    </span>
  ))

  return (
    <div aria-hidden className="pointer-events-none relative select-none overflow-hidden py-8 md:py-10">
      <motion.div className="inline-flex whitespace-nowrap font-display text-[clamp(1.8rem,4.5vw,3.4rem)] font-semibold uppercase tracking-tight will-change-transform" style={{ x }}>
        {copy(0)}{copy(1)}{copy(2)}{copy(3)}
      </motion.div>
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bg to-transparent sm:w-32" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bg to-transparent sm:w-32" />
    </div>
  )
}
