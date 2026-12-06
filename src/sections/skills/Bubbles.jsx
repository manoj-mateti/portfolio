import { useEffect, useMemo, useRef, useState } from 'react'
import { hash } from '../../lib/hash.js'
import { skillGroups } from '../../data.js'

const CENTERS = { lang: [14, 28], front: [46, 24], back: [82, 28], tools: [18, 74], concepts: [52, 72], cs: [86, 74] }

export function Bubbles({ cluster }) {
  const box = useRef(null)
  const els = useRef([])
  const [shown, setShown] = useState(false)
  const items = useMemo(() => skillGroups.flatMap(g => g.items.map((name, i) => {
    const a = (i / g.items.length) * Math.PI * 2 + hash(g.id) % 6
    const r = g.items.length === 1 ? 0 : 34 + g.items.length * 6
    const size = Math.min(96, Math.max(64, 34 + name.length * 5.5))
    return { name, g, dx: Math.cos(a) * r, dy: Math.sin(a) * r, size, rad: size / 2 }
  })), [])
  const clusterRef = useRef(cluster)
  clusterRef.current = cluster
  const stRef = useRef(null)
  // Picking a cluster shakes the field first, then everything springs back into its group.
  useEffect(() => { stRef.current?.forEach(s => { s.vx += (Math.random() - 0.5) * 3.5; s.vy += (Math.random() - 0.5) * 3.5 }) }, [cluster])

  useEffect(() => {
    const el = box.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = el.clientWidth, H = el.clientHeight
    // Start jumbled around the middle; once the section scrolls into view the bubbles spring into their groups.
    const st = items.map(it => {
      if (reduce) { const c = CENTERS[it.g.id]; return { x: c[0] / 100 * W + it.dx, y: c[1] / 100 * H + it.dy, vx: 0, vy: 0 } }
      return { x: W / 2 + (Math.random() - 0.5) * W * 0.6, y: H / 2 + (Math.random() - 0.5) * H * 0.6, vx: 0, vy: 0 }
    })
    stRef.current = st
    let t0 = 0   // when the section first became visible
    const ptr = { x: -999, y: -999, on: false }
    let drag = null, visible = true, raf = 0, last = performance.now()
    const ro = new ResizeObserver(() => { W = el.clientWidth; H = el.clientHeight })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (e.isIntersecting) { setShown(true); t0 = t0 || performance.now() } })
    io.observe(el)

    const draw = () => items.forEach((it, i) => { const n = els.current[i]; if (n) n.style.transform = `translate3d(${st[i].x - it.rad}px,${st[i].y - it.rad}px,0)` })

    const tick = now => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(2, (now - last) / 16.67); last = now
      if (!visible) return
      const t = now / 1000
      const hold = !t0 || now - t0 < 250   // let the jumble be seen before the groups form
      const intro = t0 && now - t0 < 8000     // first grouping: weaker pull, heavier damping, eased in so it glides
      const ease = intro ? Math.min(1, Math.max(0, (now - t0 - 250) / 500)) : 1
      items.forEach((it, i) => {
        const s = st[i]
        if (drag && drag.i === i) return
        const c = CENTERS[it.g.id]
        const hx = c[0] / 100 * W + it.dx, hy = c[1] / 100 * H + it.dy
        // gentle pull toward the cluster plus a slow ambient drift so the field never sits still
        const pull = hold ? 0 : (intro ? 0.0021 : 0.0021) * ease
        s.vx += (hx - s.x) * pull * dt + Math.sin(t * 0.7 + i * 1.7) * (hold ? 0.03 : 0.012) * dt
        s.vy += (hy - s.y) * pull * dt + Math.cos(t * 0.6 + i * 2.3) * (hold ? 0.03 : 0.012) * dt
        if (ptr.on) {
          const dx = s.x - ptr.x, dy = s.y - ptr.y, d = Math.hypot(dx, dy) || 1, R = it.rad + 90
          if (d < R) { const f = (1 - d / R) * 1.1 * dt; s.vx += (dx / d) * f; s.vy += (dy / d) * f }
        }
      })
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = st[i], b = st[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, min = items[i].rad + items[j].rad + 3
        if (d < min) {
          const o = (min - d) / 2, nx = dx / d, ny = dy / d
          const ad = drag && drag.i === i, bd = drag && drag.i === j
          if (!ad) { a.x -= nx * o * (bd ? 2 : 1); a.y -= ny * o * (bd ? 2 : 1); a.vx -= nx * o * 0.05; a.vy -= ny * o * 0.05 }
          if (!bd) { b.x += nx * o * (ad ? 2 : 1); b.y += ny * o * (ad ? 2 : 1); b.vx += nx * o * 0.05; b.vy += ny * o * 0.05 }
        }
      }
      items.forEach((it, i) => {
        const s = st[i]
        if (!(drag && drag.i === i)) { const damp = Math.pow(t0 && performance.now() - t0 < 8000 ? 0.95 : 0.95, dt); s.vx *= damp; s.vy *= damp; s.x += s.vx * dt; s.y += s.vy * dt }
        if (s.x < it.rad) { s.x = it.rad; s.vx = Math.abs(s.vx) * 0.6 }
        if (s.x > W - it.rad) { s.x = W - it.rad; s.vx = -Math.abs(s.vx) * 0.6 }
        if (s.y < it.rad) { s.y = it.rad; s.vy = Math.abs(s.vy) * 0.6 }
        if (s.y > H - it.rad) { s.y = H - it.rad; s.vy = -Math.abs(s.vy) * 0.6 }
      })
      draw()
    }
    draw()
    if (!reduce) raf = requestAnimationFrame(tick)

    const pos = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const onMove = e => {
      const [x, y] = pos(e); ptr.x = x; ptr.y = y; ptr.on = !drag
      if (drag) {
        const s = st[drag.i], it = items[drag.i]
        s.vx = (x - drag.ox - s.x) / 2; s.vy = (y - drag.oy - s.y) / 2   // becomes the fling velocity on release
        s.x = Math.max(it.rad, Math.min(W - it.rad, x - drag.ox)); s.y = Math.max(it.rad, Math.min(H - it.rad, y - drag.oy))
        if (reduce) draw()
      }
    }
    const onLeave = () => { ptr.on = false; ptr.x = ptr.y = -999 }
    const onDown = e => {
      const n = e.target.closest('[data-i]'); if (!n) return
      const i = +n.dataset.i; if (clusterRef.current !== 'all' && clusterRef.current !== items[i].g.id) return
      const [x, y] = pos(e); drag = { i, ox: x - st[i].x, oy: y - st[i].y }; ptr.on = false
      n.setPointerCapture?.(e.pointerId); el.style.cursor = 'grabbing'
    }
    const onUp = () => { drag = null; el.style.cursor = '' }
    el.addEventListener('pointermove', onMove); el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp) }
  }, [items])

  return (
    <div ref={box} className="relative h-[34rem] touch-pan-y select-none overflow-hidden sm:h-[30rem]">
      {items.map((s, i) => {
        const on = cluster === 'all' || cluster === s.g.id
        return (
          <div key={s.name} ref={n => (els.current[i] = n)} data-i={i} className="absolute left-0 top-0 will-change-transform"
            style={{ width: s.size, height: s.size, cursor: on ? 'grab' : 'default', pointerEvents: on ? 'auto' : 'none', touchAction: on ? 'none' : 'auto' }}>
            <span className="grid h-full w-full place-items-center rounded-full p-1 text-center text-[11px] font-semibold leading-tight transition-[opacity,transform,box-shadow] duration-500 hover:!shadow-[0_0_40px_var(--c)] sm:text-xs"
              style={{ '--c': s.g.color + '88', color: 'var(--fg)', background: `radial-gradient(circle at 35% 30%, ${s.g.color}55, ${s.g.color}22)`, border: `1px solid ${s.g.color}88`, boxShadow: `0 0 28px ${s.g.color}33`,
                opacity: shown ? (on ? 1 : 0.14) : 0, transform: shown ? `scale(${on ? 1 : 0.85})` : 'scale(0.2)', transitionDelay: `${i * 25}ms` }}>
              {s.name}
            </span>
          </div>
        )
      })}
    </div>
  )
}
