'use client'
import { useEffect, useState } from 'react'
import { P } from '@/data/portfolio'
type Day = { date: string; level: number }
export default function Heat() {
  const [d, setD] = useState<Day[] | null>(null), [bad, setBad] = useState(false), u = P.socials.github.match(/github\.com\/([^/?#]+)/)?.[1]
  useEffect(() => {
    if (!u) { setBad(true); return }
    const ac = new AbortController()
    fetch(`https://github-contributions-api.jogruber.de/v4/${u}?y=last`, { signal: ac.signal }).then(r => (r.ok ? r.json() : Promise.reject())).then(j => setD((j.contributions as Day[]).slice(-182))).catch(e => { if (e?.name !== 'AbortError') setBad(true) })
    return () => ac.abort()
  }, [u])
  return (
    <div className="card mt-12 p-6">
      <p className="eyebrow">GitHub activity · last 26 weeks</p>
      {d ? <div role="img" aria-label="GitHub contribution heatmap" className="mt-4 grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto">{d.map(x => <span key={x.date} title={x.date} className="h-2.5 w-2.5 rounded-[2px] bg-(--node)" style={{ opacity: x.level ? 0.25 + x.level * 0.19 : 0.08 }} />)}</div> : <p className="mt-4 text-sm text-(--muted)">{bad ? 'Contribution data is unavailable right now.' : 'Loading…'}</p>}
    </div>
  )
}
