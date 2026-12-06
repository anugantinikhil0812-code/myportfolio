'use client'
import { useEffect, useState } from 'react'
const L = ['INITIALIZING J.A.R.V.I.S. INTERFACE', 'LOADING PORTFOLIO MODULES', 'CALIBRATING ARC REACTOR', 'ALL SYSTEMS NOMINAL']
export default function Boot() {
  const [i, setI] = useState(0), [gone, setGone] = useState(false)
  useEffect(() => {
    if (sessionStorage.getItem('booted') || matchMedia('(prefers-reduced-motion: reduce)').matches) { setGone(true); return }
    const t = setInterval(() => setI(v => Math.min(v + 1, L.length)), 420)
    const e = setTimeout(() => { sessionStorage.setItem('booted', '1'); setGone(true) }, L.length * 420 + 700)
    return () => { clearInterval(t); clearTimeout(e) }
  }, [])
  if (gone) return null
  return (
    <div role="status" aria-label="Loading portfolio" onClick={() => setGone(true)} className="fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-(--bg) font-mono text-sm uppercase tracking-widest text-(--node)">
      <div className="w-[min(90vw,440px)]">
        {L.slice(0, i + 1).map(l => <p key={l} className="py-1">&gt; {l}</p>)}
        <div className="mt-5 h-1 bg-(--line)"><div className="h-full bg-(--accent) transition-all duration-300" style={{ width: `${(i / L.length) * 100}%` }} /></div>
        <p className="mt-3 text-[10px] text-(--muted)">Click to skip</p>
      </div>
    </div>
  )
}
