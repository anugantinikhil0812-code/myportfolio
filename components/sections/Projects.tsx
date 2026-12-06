'use client'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { P, Project } from '@/data/portfolio'
import { useApp } from '../ui/Providers'
import T from '../ui/T'
function Mock({ p }: { p: Project }) {
  if (p.images?.[0]) return (<div className="overflow-hidden rounded-2xl border border-(--line)"><img src={p.images[0]} alt={`${p.title} screenshot`} loading="lazy" className="h-full min-h-72 w-full object-cover" /></div>)
  return (
    <div className="flex h-full min-h-72 flex-col overflow-hidden rounded-2xl border border-(--line) bg-(--bg)" aria-hidden>
      <div className="flex items-center gap-1.5 border-b border-(--line) px-4 py-3"><i className="h-2.5 w-2.5 rounded-full bg-(--line)" /><i className="h-2.5 w-2.5 rounded-full bg-(--line)" /><i className="h-2.5 w-2.5 rounded-full bg-(--line)" /><span className="ml-3 font-mono text-[11px] text-(--muted)">{p.slug}.architecture</span></div>
      <ol className="grid flex-1 content-center p-6">{p.flow.map((s, i) => (<li key={s} className="flex flex-col items-center">{i > 0 && <span className="h-5 w-px bg-(--node)" />}<span className="w-full max-w-60 rounded-lg border border-(--node)/60 bg-(--card) px-3 py-2 text-center font-mono text-xs">{s}</span></li>))}</ol>
    </div>
  )
}
function Arch({ flow }: { flow: string[] }) {
  return (
    <div className="overflow-x-auto"><svg role="img" aria-label={`Architecture: ${flow.join(', then ')}`} width={flow.length * 170} height={72}>
      {flow.map((s, i) => (<g key={s}>{i > 0 && <line x1={i * 170 - 20} x2={i * 170 + 10} y1={36} y2={36} stroke="var(--muted)" />}<rect x={i * 170 + 10} y={8} width={140} height={56} rx={10} fill="var(--bg)" stroke="var(--line)" /><foreignObject x={i * 170 + 10} y={8} width={140} height={56}><div className="grid h-full place-items-center px-2 text-center font-mono text-[10px] leading-tight">{s}</div></foreignObject></g>))}
    </svg></div>
  )
}
export default function Projects() {
  const { recruiter } = useApp(), [tech, setTech] = useState(''), [sel, setSel] = useState<Project | null>(null), row = useRef<HTMLDivElement>(null)
  useEffect(() => { const f = (e: Event) => setTech((e as CustomEvent<string>).detail); addEventListener('filter', f); return () => removeEventListener('filter', f) }, [])
  useEffect(() => { if (!sel) return; const k = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [sel])
  const shown = P.projects.filter(p => !tech || p.stack.includes(tech))
  const by = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * .8, behavior: 'smooth' })
  const techs = [...new Set(P.projects.flatMap(p => p.stack))], n = P.projects.length, idx = sel ? P.projects.findIndex(p => p.slug === sel.slug) : 0
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <p className="eyebrow"><T k="selected" /></p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h2 className="d text-[clamp(2.4rem,6vw,5rem)]">Things I&rsquo;ve <span className="text-(--node)">built.</span></h2>
        <div className="flex items-center gap-3"><span className="eyebrow !text-(--muted)">Scroll or swipe sideways</span><button onClick={() => by(-1)} aria-label="Previous projects" className="grid h-10 w-10 place-items-center rounded-full border border-(--line)">←</button><button onClick={() => by(1)} aria-label="Next projects" className="grid h-10 w-10 place-items-center rounded-full border border-(--line)">→</button></div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
        <button aria-pressed={!tech} onClick={() => setTech('')} className={`tag ${!tech ? '!border-(--node) !text-(--node)' : ''}`}>All</button>
        {techs.map(t => (<button key={t} aria-pressed={tech === t} onClick={() => setTech(tech === t ? '' : t)} className={`tag ${tech === t ? '!border-(--node) !text-(--node)' : ''}`}>{t}</button>))}
      </div>
      <div ref={row} tabIndex={0} role="region" aria-label="Projects, scroll sideways" className="snap mt-8">
        {shown.map((p, i) => (
          <article key={p.slug} className="card grid w-[88vw] max-w-5xl gap-8 p-6 md:grid-cols-[1fr_1.1fr] md:p-8">
            <Mock p={p} />
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-3"><p className="eyebrow">Project 0{i + 1}</p>{i === 0 && <span className="tag !border-(--node) !text-(--node)">FEATURED</span>}</div>
              <h3 className="d mt-3 text-3xl md:text-4xl">{p.title}</h3>
              <p className="mt-4 text-(--muted)">{p.hook}</p>
              <p className="mt-4"><span className="font-mono text-xs font-bold uppercase text-(--node)">Problem: </span>{p.problem}</p>
              <p className="mt-4 border-l-2 border-(--node) pl-3 font-mono text-sm">{p.impact}</p>
              <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map(s => (<li key={s} className="tag">{s}</li>))}</ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-6"><button onClick={() => setSel(p)} className="pill pill-p"><T k="caseStudy" /></button><a href={p.github} target="_blank" rel="noopener noreferrer" className="pill"><T k="source" /></a>{p.demo && p.demo !== '#' && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="pill">Live demo</a>}</div>
            </div>
          </article>
        ))}
        {!shown.length && <p className="text-(--muted)">No projects match that filter yet.</p>}
      </div>
      <AnimatePresence>
        {sel && <motion.div key="b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)} className="fixed inset-0 z-[60] bg-black/60" />}
        {sel && (
          <motion.aside key="d" role="dialog" aria-modal="true" aria-label={sel.title} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 32, stiffness: 320 }} className="fixed right-0 top-0 z-[61] h-full w-full max-w-xl overflow-y-auto border-l border-(--line) bg-(--card) p-8">
            <button autoFocus onClick={() => setSel(null)} className="pill mb-6 !py-1.5 text-sm">Close</button>
            <h3 className="d text-4xl">{sel.title}</h3>
            {sel.images?.length ? <div className="mt-4 grid gap-3">{sel.images.map(src => (<img key={src} src={src} alt={`${sel.title} screenshot`} loading="lazy" className="rounded-xl border border-(--line)" />))}</div> : null}
            <p className="eyebrow mt-6">Problem</p><p className="mt-1 text-(--muted)">{sel.problem}</p>
            {!recruiter && (<><p className="eyebrow mt-6">Architecture</p><div className="mt-2"><Arch flow={sel.flow} /></div></>)}
            <p className="eyebrow mt-6">Challenges and solutions</p>
            <ul className="mt-2 space-y-4">{sel.challenges.map(c => (<li key={c.t}><b className="font-semibold">{c.t}</b><p className="text-sm text-(--muted)">{c.s}</p></li>))}</ul>
            <div className="mt-8 flex flex-wrap gap-3"><button onClick={() => setSel(P.projects[(idx - 1 + n) % n])} className="pill">← Previous</button><button onClick={() => setSel(P.projects[(idx + 1) % n])} className="pill">Next →</button><a href={sel.github} target="_blank" rel="noopener noreferrer" className="pill pill-p">Source code</a>{sel.demo && sel.demo !== '#' && <a href={sel.demo} target="_blank" rel="noopener noreferrer" className="pill">Live demo</a>}</div>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  )
}
