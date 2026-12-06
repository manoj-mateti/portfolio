import { useCallback, useState } from 'react'

const KEY = 'intro-done'

// The intro plays once per tab session and is skipped for visitors who prefer reduced motion.
export function useIntro() {
  const [introDone, setIntroDone] = useState(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    try { return sessionStorage.getItem(KEY) === '1' } catch { return true }
  })
  const finishIntro = useCallback(() => {
    setIntroDone(true)
    try { sessionStorage.setItem(KEY, '1') } catch {}
  }, [])
  return { introDone, finishIntro }
}
