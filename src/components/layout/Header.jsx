import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { initialsOf } from '../../lib/initials.js'
import { NAV } from '../../lib/nav.js'
import { ThemeToggle } from './ThemeToggle.jsx'
import { MobileMenu } from './MobileMenu.jsx'
import { profile } from '../../data.js'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll(); addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id === 'top' ? '' : e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ;['top', ...NAV].forEach(i => { const el = document.getElementById(i); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  const initials = initialsOf(profile.name)
  return (
    <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-x-0 top-0 z-50">
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-accent via-accent2 to-accent3" />
      <nav aria-label="Primary"
        className={`relative mx-auto mt-3 flex h-14 w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between gap-3 rounded-full border px-3 transition-all duration-300 sm:px-4 ${scrolled ? 'glass border-line shadow-lg shadow-black/10' : 'border-transparent'}`}>
        <a href="#top" className="flex items-center gap-2 rounded-full pl-1 pr-2 font-display font-semibold tracking-tight">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent via-accent2 to-accent3 text-[13px] font-bold text-white">{initials}</span>
          <span className="sr-only sm:not-sr-only">{profile.name}</span>
          <span className="sr-only">, back to top</span>
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV.map(n => (
            <li key={n}>
              <a href={`#${n}`} aria-current={active === n ? 'true' : undefined}
                className={`relative isolate rounded-full px-3.5 py-1.5 text-sm capitalize transition-colors ${active === n ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                {active === n && <motion.span layoutId="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full border border-line bg-card" />}
                {n}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <button type="button" className="hidden h-9 items-center gap-2 rounded-full border border-line bg-card px-3 text-xs text-muted transition-colors hover:text-fg sm:inline-flex">
            <span aria-hidden>{'\u2318'}</span><span>Search</span><kbd aria-hidden className="rounded border border-line px-1.5 font-mono text-[10px]">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <MobileMenu open={open} setOpen={setOpen} active={active} />
        </div>
      </nav>
    </motion.header>
  )
}
