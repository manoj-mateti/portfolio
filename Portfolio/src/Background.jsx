import { useEffect, useRef } from 'react'

// Home-section background: faint grid, soft colour wash, and an interactive
// particle network. Near the pointer, dots drift toward it, a soft glow follows
// it, and thin lines connect it to nearby dots.
export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = matchMedia('(pointer: coarse)').matches
    const LINK = coarse ? 110 : 140          // dot-to-dot link distance
    const REACH = 190                        // pointer influence radius
    let w = 0, h = 0, dots = [], raf = 0, running = false, visible = true
    let color = '180 170 255'
    const ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: false }

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue('--particle').trim() || color
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(140, Math.max(40, (w * h) / (coarse ? 14000 : 10000))))
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.6, tw: Math.random() * Math.PI * 2,
      }))
    }

    const draw = t => {
      ctx.clearRect(0, 0, w, h)
      ptr.x += (ptr.tx - ptr.x) * 0.12
      ptr.y += (ptr.ty - ptr.y) * 0.12

      if (ptr.on) {                                   // soft glow under the cursor
        const g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 250)
        g.addColorStop(0, `rgb(${color} / 0.16)`)
        g.addColorStop(1, `rgb(${color} / 0)`)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      if (!reduce) {
        for (const d of dots) {
          if (ptr.on) {                               // gentle pull toward the cursor
            const dx = ptr.x - d.x, dy = ptr.y - d.y, dist = Math.hypot(dx, dy)
            if (dist < REACH && dist > 1) {
              const k = (1 - dist / REACH) * 0.02
              d.vx += (dx / dist) * k; d.vy += (dy / dist) * k
            }
          }
          d.vx = d.vx * 0.985 + (Math.random() - 0.5) * 0.01
          d.vy = d.vy * 0.985 + (Math.random() - 0.5) * 0.01
          d.x += d.vx; d.y += d.vy
          if (d.x < -10) d.x = w + 10; else if (d.x > w + 10) d.x = -10
          if (d.y < -10) d.y = h + 10; else if (d.y > h + 10) d.y = -10
        }
      }

      ctx.lineWidth = 1
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgb(${color} / ${((1 - Math.sqrt(d2) / LINK) * 0.22).toFixed(3)})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        if (ptr.on) {                                 // lines from cursor to nearby dots
          const d = Math.hypot(a.x - ptr.x, a.y - ptr.y)
          if (d < REACH) {
            ctx.strokeStyle = `rgb(${color} / ${((1 - d / REACH) * 0.55).toFixed(3)})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(ptr.x, ptr.y); ctx.stroke()
          }
        }
      }

      for (const d of dots) {                         // twinkling dots
        const alpha = reduce ? 0.8 : 0.55 + Math.sin(t * 0.0015 + d.tw) * 0.35
        ctx.fillStyle = `rgb(${color} / ${alpha.toFixed(3)})`
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill()
      }
    }

    const loop = t => { draw(t); raf = requestAnimationFrame(loop) }
    const start = () => { if (running || reduce || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop) }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    const move = e => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      if (y < 0 || y > r.height) { ptr.on = false; return }
      if (!ptr.on) { ptr.x = x; ptr.y = y }
      ptr.tx = x; ptr.ty = y; ptr.on = true
      if (reduce) draw(0)
    }
    const leave = () => { ptr.on = false }

    readColor(); resize(); draw(0); start()
    const ro = new ResizeObserver(() => { resize(); if (!running) draw(0) }); ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop() }); io.observe(canvas)
    const vis = () => (document.hidden ? stop() : start())
    const mo = new MutationObserver(() => { readColor(); if (!running) draw(0) })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    document.addEventListener('visibilitychange', vis)
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      stop(); ro.disconnect(); io.disconnect(); mo.disconnect()
      document.removeEventListener('visibilitychange', vis)
      removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div aria-hidden className="bg-fade pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* colour wash: violet top, cyan right, pink bottom-left; tokens switch with the theme */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_70%)]" />
      <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-[70%] rounded-full bg-accent/25 blur-[120px]" />
      <div className="absolute right-0 top-20 h-[30rem] w-[30rem] translate-x-1/4 rounded-full bg-accent2/15 blur-[120px]" />
      <div className="absolute bottom-0 left-10 h-[22rem] w-[22rem] rounded-full bg-accent3/10 blur-[110px]" />
      <div className="grid-bg absolute inset-0 opacity-50" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  )
}
