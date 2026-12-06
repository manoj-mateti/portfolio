import { useEffect, useState } from 'react'

export function Rail() {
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
