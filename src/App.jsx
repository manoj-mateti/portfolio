import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { motion, AnimatePresence, animate, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import { LuArrowUpRight, LuBriefcase, LuClock, LuCode, LuGraduationCap, LuMapPin, LuMoon, LuSparkles, LuSun } from 'react-icons/lu'
import Background from './Background.jsx'
import Cursor from './Cursor.jsx'
import Intro from './Intro.jsx'
import { profile, roles, about, phrases as PHRASES } from './data.js'
import { SectionHead, Card } from './ui.jsx'
import { Experience, Projects, SkillMap, FitFinder, Contact } from './Sections.jsx'

const initialsOf = n => { const p = n.trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() }

// Staggered entrance used on first load. Skipped for visitors who prefer reduced motion.
const rise = (delay, reduce, ready = true) => reduce ? {} : {
  initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
  animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 28, filter: 'blur(8px)' },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
}

const NAV = ['about', 'experience', 'projects', 'skills', 'contact']

function ThemeToggle() {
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

function MobileMenu({ open, setOpen, active }) {
  return (
    <>
      <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}
        className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-fg lg:hidden">{open ? '\u2715' : '\u2630'}</button>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.18 }}
            className="glass absolute left-1/2 top-full mt-2 w-full -translate-x-1/2 rounded-3xl border border-line p-2 shadow-2xl lg:hidden">
            <ul>
              {NAV.map((n, i) => (
                <motion.li key={n} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={`#${n}`} onClick={() => setOpen(false)} aria-current={active === n ? 'true' : undefined}
                    className={`block rounded-2xl px-4 py-3 capitalize ${active === n ? 'bg-card text-fg' : 'text-muted'}`}>{n}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Header() {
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

// Square stage sized from its container (max 544px), so every coordinate shares one origin: the image centre.
// Orbit radii are fractions of the stage size. `ring` 0 is inner (clockwise), 1 is outer (counter-clockwise).
const MAX_STAGE = 544
const R = 64 // avatar radius in px
const RINGS = [
  { rx: 0.30, ry: 0.28, rxSm: 0.27, rySm: 0.28, speed: 0.08, parallax: 14 },
  { rx: 0.44, ry: 0.42, rxSm: 0.36, rySm: 0.40, speed: -0.05, parallax: 22 },
]
// Returns the orbit radii in px for a given stage size (tighter on narrow screens).
const orbit = (ring, size) => { const sm = size < 460; return { rx: (sm ? ring.rxSm : ring.rx) * size, ry: (sm ? ring.rySm : ring.ry) * size } }
const CHIPS = [
  { t: 'React', c: '#38d6f5', ring: 0 },
  { t: 'Next.js', c: '#fb7185', ring: 0 },
  { t: 'TypeScript', c: '#60a5fa', ring: 0 },
  { t: 'JavaScript', c: '#facc15', ring: 0 },
  { t: 'GraphQL', c: '#e535ab', ring: 1 },
  { t: 'Redux', c: '#a78bfa', ring: 1 },
  { t: 'Python', c: '#4ade80', ring: 1 },
  { t: 'AI agents', c: '#f472b6', ring: 1 },
  { t: 'RAG', c: '#fb923c', ring: 1 },
].map((c, i, all) => {
  const mates = all.filter(o => o.ring === c.ring)
  const k = mates.findIndex(o => o.t === c.t)
  return { ...c, a0: (k / mates.length) * Math.PI * 2 + (c.ring ? 0.2 : 0.6) }
})
// Related skills are linked to each other as well as to the image.
const LINKS = [[0, 1], [0, 5], [2, 3], [1, 4], [6, 7], [7, 8]]
// Every line a packet can travel on: -1 means the image centre.
const EDGES = [...CHIPS.map((_, i) => [-1, i]), ...LINKS]
const PACKETS = 14

function Avatar({ ready = true }) {
  const reduce = useReducedMotion()
  const stage = useRef(null)
  const chipEls = useRef([]), spokeEls = useRef([]), linkEls = useRef([]), packetEls = useRef([])
  const centreEls = useRef([])             // elements that shift slightly with the pointer
  const hoverRef = useRef(-1)
  const wrap = useRef(null)
  const [size, setSize] = useState(MAX_STAGE)
  const sizeRef = useRef(MAX_STAGE)
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(([en]) => { const w = Math.round(Math.min(MAX_STAGE, en.contentRect.width)); sizeRef.current = w; setSize(w) })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const [hover, setHover] = useState(-1)
  const cx = size / 2, cy = size / 2

  const setHoverBoth = i => { hoverRef.current = i; setHover(i) }

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const n = CHIPS.length
    const pos = CHIPS.map(() => ({ x: 0, y: 0 }))
    const off = CHIPS.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }))      // drag offset, springs back to 0
    const look = { x: 0, y: 0, tx: 0, ty: 0 }                       // smoothed pointer position, -1..1
    const packets = Array.from({ length: PACKETS }, (_, k) => ({
      edge: k % EDGES.length, p: Math.random(), speed: 0.004 + Math.random() * 0.006, dir: Math.random() > 0.5 ? 1 : -1,
    }))
    let drag = null, raf = 0, last = performance.now(), t = 0, visible = true

    const point = i => (i < 0 ? { x: sizeRef.current / 2, y: sizeRef.current / 2 } : pos[i])
    const springing = () => off.some(o => Math.abs(o.x) > 0.1 || Math.abs(o.y) > 0.1 || Math.abs(o.vx) > 0.1 || Math.abs(o.vy) > 0.1)

    const frame = now => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now
      if (!reduce) t += dt
      look.x += (look.tx - look.x) * 0.06; look.y += (look.ty - look.y) * 0.06
      const c = point(-1)

      for (let i = 0; i < n; i++) {
        const ring = RINGS[CHIPS[i].ring]
        const a = CHIPS[i].a0 + t * ring.speed
        const { rx, ry } = orbit(ring, sizeRef.current)
        const bx = c.x + Math.cos(a) * rx + look.x * ring.parallax
        const by = c.y + Math.sin(a) * ry + look.y * ring.parallax
        const o = off[i]
        if (!(drag && drag.i === i)) {                       // damped spring back to the orbit
          o.vx = (o.vx - o.x * 0.08) * 0.82; o.vy = (o.vy - o.y * 0.08) * 0.82
          o.x += o.vx; o.y += o.vy
        }
        pos[i].x = bx + o.x; pos[i].y = by + o.y
        const chip = chipEls.current[i]
        if (chip) chip.style.transform = `translate(${pos[i].x}px, ${pos[i].y}px) translate(-50%, -50%)`
        const s = spokeEls.current[i]
        if (s) { s.setAttribute('x1', c.x); s.setAttribute('y1', c.y); s.setAttribute('x2', pos[i].x); s.setAttribute('y2', pos[i].y) }
      }
      LINKS.forEach(([a, b], k) => {
        const l = linkEls.current[k]
        if (l) { l.setAttribute('x1', pos[a].x); l.setAttribute('y1', pos[a].y); l.setAttribute('x2', pos[b].x); l.setAttribute('y2', pos[b].y) }
      })

      const hov = hoverRef.current
      packets.forEach((pk, k) => {
        const [ea, eb] = EDGES[pk.edge]
        if (!reduce) pk.p += pk.speed * 60 * dt * (hov >= 0 && (ea === hov || eb === hov) ? 2.2 : 1)
        if (pk.p > 1) { pk.p = 0; pk.edge = Math.floor(Math.random() * EDGES.length); pk.dir = Math.random() > 0.5 ? 1 : -1 }
        const [fa, fb] = EDGES[pk.edge]
        const from = point(pk.dir === 1 ? fa : fb), to = point(pk.dir === 1 ? fb : fa)
        const el2 = packetEls.current[k]
        if (el2) {
          el2.setAttribute('cx', from.x + (to.x - from.x) * pk.p)
          el2.setAttribute('cy', from.y + (to.y - from.y) * pk.p)
          el2.setAttribute('opacity', reduce ? 0 : Math.sin(pk.p * Math.PI).toFixed(3))
          el2.setAttribute('fill', CHIPS[fa < 0 ? fb : fa].c)
        }
      })
      raf = 0
      if (visible && !document.hidden && (!reduce || drag || springing())) raf = requestAnimationFrame(frame)
    }
    const kick = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame) } }

    const onMove = e => {
      const r = el.getBoundingClientRect()
      if (drag) {
        const o = off[drag.i]
        const baseX = pos[drag.i].x - o.x, baseY = pos[drag.i].y - o.y
        const k = 1
        o.x = (e.clientX - r.left) * k - drag.dx - baseX; o.y = (e.clientY - r.top) * k - drag.dy - baseY
        o.vx = o.vy = 0; kick()
      } else if (e.pointerType === 'mouse') {
        look.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2))
        look.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2))
        if (reduce) return
      }
    }
    const onDown = e => {
      const chip = e.target.closest('[data-node]')
      if (!chip) return
      const i = Number(chip.dataset.node), r = el.getBoundingClientRect()
      const k = 1
      drag = { i, dx: (e.clientX - r.left) * k - pos[i].x, dy: (e.clientY - r.top) * k - pos[i].y }
      chip.setPointerCapture(e.pointerId); setHoverBoth(i)
    }
    const onUp = () => { if (drag) { off[drag.i].vx = off[drag.i].vy = 0 } drag = null; kick() }
    const onLeave = () => { look.tx = 0; look.ty = 0 }
    const onVis = () => { cancelAnimationFrame(raf); raf = 0; kick() }

    el.addEventListener('pointerdown', onDown)
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; cancelAnimationFrame(raf); raf = 0; kick() })
    io.observe(el)
    frame(performance.now())
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('pointerdown', onDown)
      removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduce, size])

  return (
    <motion.div initial={reduce ? false : { opacity: 0, scale: 0.8 }} animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }} transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[544px] touch-none select-none lg:mx-0 lg:-mr-6 lg:w-auto lg:-translate-y-12" style={{ height: size }} aria-label="Skills cluster">
      <div ref={wrap} className="absolute inset-x-0 top-0 h-0" />
      <div ref={stage} className="absolute left-0 top-0" style={{ width: size, height: size }}>
        <svg className="absolute inset-0 overflow-visible" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
          {LINKS.map(([a, b], k) => (
            <line key={`l${a}-${b}`} ref={el => (linkEls.current[k] = el)} strokeDasharray="3 4"
              stroke={hover === a || hover === b ? CHIPS[hover].c : 'var(--accent)'}
              strokeOpacity={hover === a || hover === b ? 0.9 : 0.16} strokeWidth={hover === a || hover === b ? 1.5 : 1}
              style={{ transition: 'stroke 0.2s, stroke-opacity 0.2s, stroke-width 0.2s' }} />
          ))}
          {CHIPS.map((c, i) => (
            <line key={c.t} ref={el => (spokeEls.current[i] = el)} x1={cx} y1={cy} x2={cx} y2={cy}
              stroke={hover === i ? c.c : 'var(--accent)'} strokeOpacity={hover === i ? 0.95 : 0.35} strokeWidth={hover === i ? 2 : 1}
              style={{ transition: 'stroke 0.2s, stroke-opacity 0.2s, stroke-width 0.2s' }} />
          ))}
          {Array.from({ length: PACKETS }, (_, k) => (
            <circle key={k} ref={el => (packetEls.current[k] = el)} r="3" fill="var(--accent)" opacity="0" />
          ))}
        </svg>

        <div ref={el => (centreEls.current[0] = el)} className="absolute inset-0">
          <div aria-hidden className="absolute rounded-full" style={{ left: cx - size * 0.26, top: cy - size * 0.26, width: size * 0.52, height: size * 0.52, background: 'radial-gradient(circle closest-side, color-mix(in srgb, var(--accent) 35%, transparent) 0%, transparent 100%)' }} />
          {!reduce && (
            <span aria-hidden className="absolute rounded-full border border-accent/50"
              style={{ left: cx - R, top: cy - R, width: R * 2, height: R * 2, animation: 'avatar-pulse 2s cubic-bezier(.2,.6,.4,1) infinite' }} />
          )}
        </div>

        {CHIPS.map((c, i) => (
          <span key={c.t} ref={el => (chipEls.current[i] = el)} data-node={i} tabIndex={0}
            onPointerEnter={() => setHoverBoth(i)} onPointerLeave={() => setHoverBoth(-1)} onFocus={() => setHoverBoth(i)} onBlur={() => setHoverBoth(-1)}
            style={{ left: 0, top: 0, borderColor: hover === i ? c.c : undefined, zIndex: hover === i ? 5 : undefined, willChange: 'transform' }}
            className="absolute flex cursor-grab items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 py-2 text-sm shadow-lg backdrop-blur outline-none transition-[border-color,box-shadow] active:cursor-grabbing">
            <span className="h-2 w-2 rounded-full" style={{ background: c.c }} />{c.t}
          </span>
        ))}

        <div ref={el => (centreEls.current[1] = el)} className="absolute z-10" style={{ left: cx - R, top: cy - R, width: R * 2, height: R * 2 }}>
          <img src="/profile.png" alt={`Portrait of ${profile.name}`} width="128" height="128" loading="eager" decoding="async" draggable={false}
            className="h-full w-full rounded-full object-cover ring-2 ring-accent/60 ring-offset-4 ring-offset-bg" style={{ objectPosition: '50% 25%' }} />
        </div>
      </div>
    </motion.div>
  )
}


function RotatingPhrase() {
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

function Hero({ ready = true }) {
  const reduce = useReducedMotion()
  const parts = profile.name.split(' ')
  const last = parts.pop(), first = parts.join(' ')
  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <Background />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <motion.div {...rise(0.15, reduce, ready)} className="flex flex-wrap items-center gap-5 text-muted">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-fg">
              <span className="relative flex h-2 w-2"><span aria-hidden className="absolute inset-0 rounded-full bg-emerald-400" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} /><span className="relative h-2 w-2 rounded-full bg-emerald-400" /></span>{profile.role} @ {profile.company}
            </p>
            <p className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-xs text-muted sm:text-sm"><LuMapPin size={14} aria-hidden />{profile.location}</p>
          </motion.div>
          <h1 className="mt-8 whitespace-nowrap font-display text-[2.6rem] font-bold leading-[1.05] sm:text-7xl lg:text-[5rem]">
            <motion.span {...rise(0.3, reduce, ready)} className="block">{first}</motion.span>
            <motion.span {...rise(0.45, reduce, ready)} className="block"><span className="bg-[linear-gradient(100deg,var(--accent)_0%,var(--accent-2)_50%,var(--accent-3)_100%)] bg-clip-text text-transparent">{last}</span><span className="text-accent3">.</span></motion.span>
          </h1>
          <motion.p {...rise(0.65, reduce, ready)} className="mt-8 text-2xl font-normal text-muted sm:text-3xl">{profile.role} at {profile.company}. I build <RotatingPhrase /></motion.p>
          <motion.p {...rise(0.8, reduce, ready)} className="mt-6 max-w-xl text-xl leading-relaxed text-muted/80">{profile.bio}</motion.p>
          <motion.div {...rise(0.95, reduce, ready)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex h-14 items-center gap-2 rounded-full bg-fg/70 px-7 font-semibold text-bg shadow-xl shadow-accent/20 transition hover:bg-fg/80">
              View work <FiArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href={profile.resume} download className="inline-flex h-14 items-center gap-2 rounded-full border border-line bg-white/60 px-7 font-semibold text-fg transition hover:border-accent dark:bg-white/5">
              <FiDownload size={16} aria-hidden /> Download résumé
            </a>
            <ul className="ml-1 flex items-center gap-1" aria-label="Social links">
              {[[FaGithub, 'GitHub', profile.links.github], [FaLinkedin, 'LinkedIn', profile.links.linkedin], [SiLeetcode, 'LeetCode', profile.links.leetcode]].map(([Icon, label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-card hover:text-fg"><Icon size={22} aria-hidden /></a></li>
              ))}
            </ul>
          </motion.div>
        </div>
        <Avatar ready={ready} />
      </div>
    </section>
  )
}

function Rail() {
  const ids = ['top', 'about', 'experience', 'projects', 'skills', 'fit', 'contact']
  const [cur, setCur] = useState('top')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(i => { const el = document.getElementById(i); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-label="Section progress" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
      {ids.map(i => (
        <a key={i} href={`#${i}`} aria-label={i} className="flex items-center gap-2">
          {cur === i && <span className="font-mono text-[11px] uppercase tracking-wider">{i === 'top' ? 'home' : i === 'fit' ? 'fit finder' : i}</span>}
          <span className={`block rounded-full transition-all ${cur === i ? 'h-2 w-8 bg-accent' : 'h-2 w-2 bg-muted/50'}`} />
        </a>
      ))}
    </nav>
  )
}

const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min }

// Big band of role phrases between the hero and About. It drifts on its own, speeds up while you scroll,
// Always scrolls left. Static for visitors who prefer reduced motion.
function RoleStrip({ items, baseVelocity = -1.1 }) {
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

  const x = useTransform(base, v => `${wrap(-25, 0, v)}%`)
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

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value, reduce])
  return <span ref={ref}>{n}{suffix}</span>
}

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t) }, [])
  const text = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(now)
  return <time className="font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{text}</time>
}

const CardTop = ({ label, Icon }) => (
  <div className="flex items-center justify-between text-muted">
    <span className="font-mono text-xs uppercase tracking-widest">{label}</span>
    <Icon size={18} aria-hidden />
  </div>
)

function About() {
  const firstName = profile.name.split(' ')[0]
  const city = profile.location.split(',')[0]
  return (
    <section id="about" aria-labelledby="about-title" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHead eyebrow="About" title={<>Engineer first, <span className="text-gradient">builder</span> always.</>}>
        {about.intro}
      </SectionHead>

      <div className="grid auto-rows-[minmax(0,auto)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Card className="col-span-2 lg:row-span-2">
          <div className="flex h-full flex-col gap-6">
            <div className="flex items-center gap-5 sm:gap-6">
              <img src="/profile.png" alt={`Portrait of ${profile.name}`} width="144" height="144" loading="lazy" decoding="async"
                className="h-28 w-28 shrink-0 rounded-2xl object-cover ring-1 ring-line sm:h-36 sm:w-36" style={{ objectPosition: '50% 25%' }} />
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Hi, I{'’'}m {firstName}.</h3>
                <p className="mt-1 text-muted">{profile.role}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="chip inline-flex items-center gap-1"><LuMapPin size={12} aria-hidden />{profile.location}</span>
                  <span className="chip inline-flex items-center gap-1"><LuBriefcase size={12} aria-hidden />{profile.company}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-5">
              <p className="leading-relaxed text-muted">{about.summary}</p>
              <p className="text-sm leading-relaxed text-subtle">{about.detail}</p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2 sm:col-span-1" delay={0.05}>
          <div className="flex h-full flex-col justify-between gap-6">
            <CardTop label="Now" Icon={LuBriefcase} />
            <div>
              <p className="font-display text-2xl font-semibold">{profile.company}</p>
              <p className="mt-1 text-sm text-muted">{profile.role}</p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2 sm:col-span-1" delay={0.1}>
          <div className="flex h-full flex-col justify-between gap-6">
            <CardTop label={city} Icon={LuClock} />
            <div>
              <LocalTime />
              <p className="mt-1 text-sm text-muted">Local time {'\u00B7'} IST (UTC+5:30)</p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2" delay={0.15}>
          <div className="flex h-full flex-col justify-between gap-5">
            <CardTop label="Also building" Icon={LuSparkles} />
            <div>
              <p className="font-display text-xl font-semibold leading-snug">{about.building}</p>
              <a href="#projects" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                See the projects <LuArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </div>
        </Card>

        {about.stats.map((s, i) => (
          <Card key={s.label} className="col-span-1" delay={0.05 * i}>
            <div className="flex h-full flex-col justify-between gap-3">
              <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="text-gradient"><CountUp value={s.value} suffix={s.suffix} /></span>
              </p>
              <div>
                <p className="text-sm font-medium text-fg">{s.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-subtle">{s.detail}</p>
              </div>
            </div>
          </Card>
        ))}

        <Card className="col-span-2" delay={0.05}>
          <div className="flex h-full items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2 text-accent2"><LuGraduationCap size={20} aria-hidden /></span>
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold">{about.education.school}</p>
              <p className="text-sm text-muted">{about.education.degree}</p>
              <p className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="chip">{about.education.start} {'\u2013'} {about.education.end}</span>
                <span className="chip text-fg">{about.education.grade}</span>
              </p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2" delay={0.1}>
          <div className="flex h-full items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2 text-amber-400"><LuCode size={20} aria-hidden /></span>
            <div>
              <p className="font-display text-lg font-semibold">Problem solver</p>
              <p className="text-sm text-muted">{about.problemSolver}</p>
              <a href={profile.links.leetcode} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                LeetCode <LuArrowUpRight size={14} aria-hidden /><span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

const INTRO_KEY = 'intro-done'

export default function App() {
  useEffect(() => { document.title = `${profile.name} · ${profile.role}` }, [])
  // Plays once per tab session; skipped for visitors who prefer reduced motion.
  const [introDone, setIntroDone] = useState(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    try { return sessionStorage.getItem(INTRO_KEY) === '1' } catch { return true }
  })
  const finishIntro = useCallback(() => {
    setIntroDone(true)
    try { sessionStorage.setItem(INTRO_KEY, '1') } catch {}
  }, [])
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-white">Skip to main content</a>
      <Cursor />
      <AnimatePresence>{!introDone && <Intro onDone={finishIntro} />}</AnimatePresence>
      <Header />
      <Rail />
      <main>
        <Hero ready={introDone} /><RoleStrip items={roles} /><About /><Experience /><Projects /><SkillMap /><FitFinder /><Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        {'©'} {new Date().getFullYear()} {profile.name} {'·'} <a className="hover:text-fg" href={profile.links.github}>GitHub</a> {'·'} <a className="hover:text-fg" href={profile.links.linkedin}>LinkedIn</a>
      </footer>
    </>
  )
}
