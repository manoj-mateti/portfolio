import { motion, AnimatePresence } from 'framer-motion'
import { NAV } from '../../lib/nav.js'

export function MobileMenu({ open, setOpen, active }) {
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
