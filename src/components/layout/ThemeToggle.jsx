import { useState } from 'react'
import { flushSync } from 'react-dom'
import { motion } from 'framer-motion'
import { LuMoon, LuSun } from 'react-icons/lu'

export function ThemeToggle() {
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'))

  const apply = next => {
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    document.documentElement.classList.toggle('light', !next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch {}
  }

  // Circular reveal: the new theme grows out of the button across the whole page.
  const toggle = e => {
    const next = !dark
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2, y = r.top + r.height / 2
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) return apply(next)
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(() => flushSync(() => apply(next))).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    }).catch(() => {})
  }

  return (
    <button onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:text-fg">
      <motion.span key={dark} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
        {dark ? <LuSun size={16} aria-hidden /> : <LuMoon size={16} aria-hidden />}
      </motion.span>
    </button>
  )
}
