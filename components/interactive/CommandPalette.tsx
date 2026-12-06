'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { P } from '@/data/portfolio'
import { useApp } from '../ui/Providers'
export default function CommandPalette() {
  const { paletteOpen: o, setPaletteOpen: set, toggleTheme, setRecruiter, toast } = useApp(), [q, setQ] = useState(''), [i, setI] = useState(0), ref = useRef<HTMLInputElement>(null)
  const items = useMemo(() => {
    const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    return [
      ...['home', 'about', 'projects', 'timeline', 'terminal', 'contact'].map(s => ({ l: `Go to ${s}`, f: () => go(s) })),
      ...[...new Set(P.projects.flatMap(p => p.stack))].map(t => ({ l: `Filter projects: ${t}`, f: () => { dispatchEvent(new CustomEvent('filter', { detail: t })); go('projects') } })),
      { l: 'Copy email', f: () => { navigator.clipboard.writeText(P.email).then(() => toast('Email copied'), () => toast('Copy failed')) } },
      ...(P.resume ? [{ l: 'Open resume', f: () => { window.open(P.resume, '_blank', 'noopener') } }] : []),
      { l: 'Open printable CV', f: () => { window.open('/cv', '_blank') } },
      { l: 'Toggle light / dark', f: toggleTheme },
      { l: 'Recruiter TL;DR mode', f: () => setRecruiter(true) },
      { l: 'Engineer deep-dive mode', f: () => setRecruiter(false) },
      { l: 'sudo hire-me', f: () => toast('Permission granted. Say hello: ' + P.email) },
    ]
  }, [toggleTheme, setRecruiter, toast])
  const list = items.filter(x => x.l.toLowerCase().includes(q.toLowerCase())).slice(0, 8)
  useEffect(() => { if (o) { setQ(''); setI(0); setTimeout(() => ref.current?.focus()) } }, [o])
  if (!o) return null
  const run = (k: number) => { list[k]?.f(); set(false) }
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') set(false)
    if (e.key === 'ArrowDown') { e.preventDefault(); setI(v => Math.min(v + 1, list.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI(v => Math.max(v - 1, 0)) }
    if (e.key === 'Enter') run(i)
  }
  return (
    <div role="dialog" aria-modal="true" aria-label="Command palette" onClick={() => set(false)} onKeyDown={key} className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 p-4 pt-[15vh] backdrop-blur-sm">
      <div onClick={e => e.stopPropagation()} className="w-full max-w-lg overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
        <input ref={ref} value={q} onChange={e => { setQ(e.target.value); setI(0) }} placeholder="Type a command" aria-label="Search commands" className="w-full border-b border-(--line) bg-transparent px-5 py-4 outline-none" />
        <ul role="listbox">
          {list.map((x, k) => (<li key={x.l} role="option" aria-selected={k === i}><button onClick={() => run(k)} onMouseEnter={() => setI(k)} className={`w-full px-5 py-3 text-left text-sm ${k === i ? 'bg-(--line)' : ''}`}>{x.l}</button></li>))}
          {!list.length && <li className="px-5 py-3 text-sm text-(--muted)">No matches</li>}
        </ul>
      </div>
    </div>
  )
}
