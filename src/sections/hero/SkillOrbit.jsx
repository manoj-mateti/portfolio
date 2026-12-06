import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data.js'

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

export function SkillOrbit({ ready = true }) {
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
