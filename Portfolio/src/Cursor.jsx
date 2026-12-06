import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

// Custom cursor: an exact-position dot plus a spring-lagged ring.
//  - ring grows and gets a faint fill over links and buttons
//  - pressing shrinks both
//  - over text fields the native cursor returns
//  - elements with data-cursor="Label" show a label pill instead of the ring
// Only active for a real mouse and when reduced motion is off.
function useMedia(query) {
  const [m, setM] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const mq = matchMedia(query)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return m
}

function CursorInner() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 320, damping: 26, mass: 0.55 })
  const sy = useSpring(y, { stiffness: 320, damping: 26, mass: 0.55 })
  const [mode, setMode] = useState('hidden') // hidden | default | link | text | label
  const [label, setLabel] = useState('')
  const [down, setDown] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add('cursor-fx')
    const move = e => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target
      if (!(t instanceof Element)) return setMode('default')
      if (t.closest('input, textarea, select, [contenteditable="true"]')) return setMode('text')
      const tagged = t.closest('[data-cursor]')
      if (tagged?.dataset.cursor) { setLabel(tagged.dataset.cursor); return setMode('label') }
      if (t.closest('a, button, [role="button"], [role="tab"], summary, label')) return setMode('link')
      setMode('default')
    }
    const leave = () => setMode('hidden')
    const press = () => setDown(true), release = () => setDown(false)
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', press, { passive: true })
    addEventListener('pointerup', release, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('cursor-fx')
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', press)
      removeEventListener('pointerup', release)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  const ringVisible = mode === 'default' || mode === 'link'
  const size = mode === 'link' ? 52 : 32
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95]" style={{ x: sx, y: sy }}>
        <motion.div className="absolute rounded-full border border-white mix-blend-difference" style={{ translateX: '-50%', translateY: '-50%' }}
          animate={{ width: size, height: size, opacity: ringVisible ? 1 : 0, scale: down ? 0.8 : 1,
            backgroundColor: mode === 'link' ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0)' }}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }} />
        <AnimatePresence>
          {mode === 'label' && (
            <motion.span key={label} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: down ? 0.92 : 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-fg px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-bg">
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: mode === 'hidden' || mode === 'text' || mode === 'label' ? 0 : 1, scale: down ? 0.6 : 1 }}
        transition={{ duration: 0.15 }} />
    </>
  )
}

export default function Cursor() {
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  return finePointer && !reduce ? <CursorInner /> : null
}
