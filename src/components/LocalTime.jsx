import { useEffect, useState } from 'react'

export function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t) }, [])
  const text = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(now)
  return <time className="font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{text}</time>
}
