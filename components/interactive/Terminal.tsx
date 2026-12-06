'use client'
import { useEffect, useRef, useState, FormEvent } from 'react'
import { P } from '@/data/portfolio'
import { useApp } from '../ui/Providers'
type Line = { c?: string; o: string }
function answer(raw: string): string {
  const q = raw.trim().toLowerCase()
  if (q === 'help') return 'Commands: help, whoami, projects, projects --ai, skills, experience, contact, sudo hire-me, clear.\nOr ask a plain-English question about my background.'
  if (q === 'whoami') return `${P.name}. ${P.role}. ${P.bio}`
  if (q.startsWith('projects')) { const l = q.includes('--ai') ? P.projects.filter(p => p.category === 'AI / ML') : P.projects; return l.length ? l.map(p => `${p.title}\n  ${p.hook}`).join('\n') : 'No AI / ML projects listed yet. Try: projects' }
  if (q === 'skills') return P.stack.map(g => `${g.name}: ${g.items.join(', ')}`).join('\n')
  if (q === 'experience') return P.experience.length ? P.experience.map(e => `${e.when}  ${e.what} at ${e.where}`).join('\n') : 'No internships listed yet. I am looking for my first one: ' + P.availability + '.'
  if (q === 'contact') return `${P.email}\nGitHub: ${P.socials.github}\nLinkedIn: ${P.socials.linkedin}`
  if (q === 'sudo hire-me') return P.resume ? `Permission granted. Resume: ${P.resume}` : `Permission granted. Email: ${P.email}`
  const words = q.split(/\W+/).filter(w => w.length > 2), score = (t: string) => words.filter(w => t.toLowerCase().includes(w)).length
  const best = [...P.projects.map(p => ({ s: score(JSON.stringify(p)), t: `${p.title}: ${p.hook} Stack: ${p.stack.join(', ')}.` })), ...P.stack.map(g => ({ s: score(g.name + g.items.join(' ')), t: `${g.name}: ${g.items.join(', ')}` }))].sort((a, b) => b.s - a.s)[0]
  return best.s > 0 ? best.t : 'I only answer from this portfolio and found nothing for that. Try: projects, skills, contact.'
}
export default function Terminal() {
  const { recruiter } = useApp(), [lines, setL] = useState<Line[]>([{ o: 'Type help to begin.' }]), [v, setV] = useState(''), end = useRef<HTMLDivElement>(null), t = useRef(0)
  useEffect(() => () => clearInterval(t.current), [])
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [lines])
  if (recruiter) return null
  const submit = (e: FormEvent) => {
    e.preventDefault(); const c = v.trim(); setV(''); if (!c) return
    if (c === 'clear') { setL([]); return }
    const a = answer(c); let n = 0; clearInterval(t.current)
    setL(l => [...l, { c, o: '' }])
    t.current = window.setInterval(() => { n += 3; setL(l => l.map((x, i) => (i === l.length - 1 ? { ...x, o: a.slice(0, n) } : x))); if (n >= a.length) clearInterval(t.current) }, 16)
  }
  return (
    <section id="terminal" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="font-display text-3xl font-bold">Ask my portfolio</h2>
      <div className="mt-6 rounded-2xl border border-(--line) bg-(--card) p-5 font-mono text-sm">
        <div role="log" aria-live="polite" className="h-64 overflow-y-auto">
          {lines.map((l, i) => (<div key={i}>{l.c !== undefined && <p className="text-(--node)">$ {l.c}</p>}<p className="whitespace-pre-wrap text-(--muted)">{l.o}</p></div>))}
          <div ref={end} />
        </div>
        <form onSubmit={submit} className="mt-3 flex gap-2 border-t border-(--line) pt-3"><span className="text-(--node)">$</span><input value={v} onChange={e => setV(e.target.value)} aria-label="Terminal command" placeholder="help" autoComplete="off" className="flex-1 bg-transparent outline-none" /></form>
      </div>
    </section>
  )
}
