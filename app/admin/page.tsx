'use client'
import { useCallback, useEffect, useState } from 'react'
import { THEMES } from '@/data/themes'
/* eslint-disable @typescript-eslint/no-explicit-any */
const SHAPES: Record<string, any> = { posts: { title: '', date: '', summary: '', body: '' }, images: '', achievements: { title: '', detail: '', year: '', link: '' }, events: { date: '', title: '', detail: '', link: '' }, articles: { title: '', source: '', date: '', summary: '', link: '' }, testimonials: { quote: '', name: '', role: '' }, highlights: { label: '', title: '' }, stats: { value: '', label: '' }, experience: { when: '', what: '', where: '' }, challenges: { t: '', s: '' }, projects: { slug: '', title: '', hook: '', category: 'Full-Stack', stack: [], impact: '', problem: '', challenges: [], flow: [], github: '', demo: '' }, stack: { name: '', items: [] } }
const blank = (v: any): any => typeof v === 'string' ? '' : typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : Array.isArray(v) ? [] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) : ''
function Node({ k, v, set }: { k: string; v: any; set: (x: any) => void }) {
  if (typeof v === 'boolean') return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={v} onChange={e => set(e.target.checked)} />{k}</label>
  if (typeof v === 'number') return <label className="grid gap-1"><span className="hud-label">{k}</span><input type="number" value={v} onChange={e => set(Number(e.target.value))} className="fld" /></label>
  if (typeof v === 'string') {
    const color = /^#[0-9a-f]{6}$/i.test(v)
    return <label className="grid gap-1"><span className="hud-label">{k}</span>{color ? <input type="color" value={v} onChange={e => set(e.target.value)} className="h-10 w-20 bg-transparent" /> : v.length > 70 || v.includes('\n') ? <textarea value={v} rows={3} onChange={e => set(e.target.value)} className="fld" /> : <input value={v} onChange={e => set(e.target.value)} className="fld" />}</label>
  }
  if (Array.isArray(v)) {
    const proto = v.length ? blank(v[0]) : (SHAPES[k] ?? '')
    const move = (i: number, d: number) => { const j = i + d; if (j < 0 || j >= v.length) return; const c = [...v];[c[i], c[j]] = [c[j], c[i]]; set(c) }
    return (
      <fieldset className="grp"><legend className="hud-label">{k} ({v.length})</legend>
        {v.map((x, i) => (<div key={i} className="flex gap-2"><div className="min-w-0 flex-1"><Node k={`${k} ${i + 1}`} v={x} set={n => set(v.map((y, j) => j === i ? n : y))} /></div>
          <div className="flex flex-col gap-1"><button type="button" aria-label="Move up" onClick={() => move(i, -1)} className="hud-btn">↑</button><button type="button" aria-label="Move down" onClick={() => move(i, 1)} className="hud-btn">↓</button><button type="button" aria-label="Delete" onClick={() => confirm('Delete this item?') && set(v.filter((_, j) => j !== i))} className="hud-btn text-red-400">×</button></div></div>))}
        {k === 'images' ? <ImageAdd onAdd={p => set([...v, p])} /> : <button type="button" onClick={() => set([...v, structuredClone(proto)])} className="hud-btn self-start">+ Add</button>}</fieldset>
    )
  }
  if (v && typeof v === 'object') return <fieldset className="grp"><legend className="hud-label">{k}</legend>{Object.entries(v).map(([kk, x]) => <Node key={kk} k={kk} v={x} set={n => set({ ...v, [kk]: n })} />)}</fieldset>
  return null
}
function PhotoPanel({ photo, onChange, notify }: { photo: string; onChange: (v: string) => void; notify: (m: string) => void }) {
  const [prev, setPrev] = useState('')
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = ''; if (!f) return
    if (!f.type.startsWith('image/') || f.size > 10e6) { notify('Choose an image file under 10 MB.'); return }
    const url = URL.createObjectURL(f), im = new Image()
    im.onerror = () => notify('That file could not be read as an image.')
    im.onload = async () => {
      const s = Math.min(im.width, im.height), c = document.createElement('canvas'); c.width = c.height = 720
      c.getContext('2d')!.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 720, 720); URL.revokeObjectURL(url)
      const image = c.toDataURL('image/jpeg', .85); notify('Uploading photo…')
      const r = await fetch('/api/upload', { method: 'POST', body: JSON.stringify({ image }) }), j = await r.json().catch(() => ({}))
      if (r.ok) { setPrev(image); onChange(`/photo.jpg?v=${Date.now()}`); notify('Photo uploaded. Press Save & publish to show it on the site.') } else notify(j.error ?? 'Upload failed.')
    }
    im.src = url
  }
  const shown = prev || photo
  return (
    <div className="grp"><span className="hud-label">photo</span>
      <div className="flex items-center gap-4">
        {shown ? <img src={shown} alt="Current profile photo" className="h-24 w-24 rounded-xl border border-(--line) object-cover" /> : <div className="grid h-24 w-24 place-items-center rounded-xl border border-dashed border-(--line) text-xs text-(--muted)">No photo</div>}
        <div className="grid gap-2"><label className="hud-btn cursor-pointer focus-within:outline-2">Choose image<input type="file" accept="image/*" onChange={pick} className="sr-only" /></label>{photo && <button type="button" className="hud-btn" onClick={() => { setPrev(''); onChange('') }}>Remove</button>}</div>
      </div>
      <p className="text-xs text-(--muted)">Cropped to a square and resized to 720 px. A clear, well-lit headshot works best.</p>
    </div>
  )
}
function ResumePanel({ resume, onChange, notify }: { resume: string; onChange: (v: string) => void; notify: (m: string) => void }) {
  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = ''; if (!f) return
    if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) { notify('Choose a PDF file.'); return }
    if (f.size > 4e6) { notify('That PDF is over 4 MB. Compress it and try again.'); return }
    notify('Uploading resume…')
    const r = await fetch('/api/resume', { method: 'POST', headers: { 'Content-Type': 'application/pdf' }, body: f }), j = await r.json().catch(() => ({}))
    if (r.ok) { onChange(`/resume.pdf?v=${Date.now()}`); notify('Resume uploaded. Press Save & publish to make it live.') } else notify(j.error ?? 'Upload failed.')
  }
  return (
    <div className="grp"><span className="hud-label">resume (PDF)</span>
      <div className="flex flex-wrap items-center gap-3">
        <label className="hud-btn cursor-pointer focus-within:outline-2">Upload PDF<input type="file" accept="application/pdf,.pdf" onChange={pick} className="sr-only" /></label>
        {resume && <a href={resume} target="_blank" rel="noopener noreferrer" className="hud-btn">Open current</a>}
        {resume && <button type="button" className="hud-btn" onClick={() => onChange('')}>Remove</button>}
      </div>
      <p className="text-xs text-(--muted)">Max 4 MB. Visitors open it from the Resume buttons. You can also paste an external link in the resume field below.</p>
    </div>
  )
}
const LABELS: Record<string, string> = { bg: 'Background', fg: 'Text', accent: 'Accent (buttons, highlights)', panel: 'Panel (photo frame, ticker band)' }
function ThemePanel({ theme, onChange }: { theme: any; onChange: (t: any) => void }) {
  useEffect(() => { const s = document.documentElement.style; s.setProperty('--tbg', theme.bg); s.setProperty('--tfg', theme.fg); s.setProperty('--tacc', theme.accent); s.setProperty('--tpanel', theme.panel) }, [theme])
  return (
    <div className="grid gap-6">
      <div><p className="hud-label mb-3">15 color themes</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{THEMES.map(t => (
          <button key={t.name} type="button" onClick={() => onChange({ ...t })} aria-pressed={theme.name === t.name} className={`hud-btn flex items-center gap-3 !p-2 text-left ${theme.name === t.name ? 'on' : ''}`}>
            <span className="flex h-8 w-14 shrink-0 overflow-hidden rounded-sm border border-(--line)"><i style={{ background: t.bg }} className="flex-1" /><i style={{ background: t.panel }} className="flex-1" /><i style={{ background: t.accent }} className="flex-1" /></span><span className="text-xs">{t.name}</span>
          </button>))}</div></div>
      <div className="grp"><span className="hud-label">Custom colors</span>
        <div className="grid gap-4 sm:grid-cols-2">{(['bg', 'fg', 'accent', 'panel'] as const).map(k => (<label key={k} className="flex items-center gap-3 text-sm"><input type="color" value={theme[k]} onChange={e => onChange({ ...theme, name: 'Custom', [k]: e.target.value })} className="h-9 w-14 bg-transparent" />{LABELS[k]}</label>))}</div></div>
      <p className="text-xs text-(--muted)">Colors preview instantly on this page. Press Save &amp; publish to apply them to the live site. Visitors can still flip light and dark, which swaps background and text.</p>
    </div>
  )
}
function ImageAdd({ onAdd }: { onAdd: (p: string) => void }) {
  const [st, setSt] = useState('')
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = ''; if (!f) return
    if (!f.type.startsWith('image/') || f.size > 12e6) { setSt('Choose an image under 12 MB.'); return }
    const url = URL.createObjectURL(f), im = new Image(); im.onerror = () => setSt('Could not read that image.')
    im.onload = async () => {
      const sc = Math.min(1, 1280 / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc)
      c.getContext('2d')!.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); setSt('Uploading…')
      const r = await fetch('/api/media', { method: 'POST', body: JSON.stringify({ image: c.toDataURL('image/jpeg', .8) }) }), j = await r.json().catch(() => ({}))
      if (r.ok) { onAdd(j.path); setSt('Added. Press Save & publish.') } else setSt(j.error ?? 'Upload failed.')
    }
    im.src = url
  }
  return (<div className="flex flex-wrap items-center gap-3"><label className="hud-btn cursor-pointer focus-within:outline-2">Upload screenshot<input type="file" accept="image/*" onChange={pick} className="sr-only" /></label><span className="text-xs text-(--muted)">{st}</span></div>)
}
function PreviewPanel({ data }: { data: any }) {
  const [n, setN] = useState(0)
  useEffect(() => { sessionStorage.setItem('pf-draft', JSON.stringify(data)); setN(x => x + 1) }, [data])
  return (<div className="grid gap-3"><p className="text-xs text-(--muted)">Live preview of your unsaved draft. Nothing is published until you press Save &amp; publish.</p><iframe key={n} src="/preview" title="Draft preview" className="h-[75vh] w-full rounded-xl border border-(--line) bg-white" /></div>)
}
function HistoryPanel({ onRestore }: { onRestore: (d: any) => void }) {
  const [items, setItems] = useState<any[] | null>(null), [note, setNote] = useState('')
  useEffect(() => { fetch('/api/history').then(r => r.json()).then(j => { setItems(j.items ?? []); setNote(j.note ?? '') }).catch(() => setNote('Could not load history.')) }, [])
  const restore = async (sha: string) => { const r = await fetch('/api/history', { method: 'POST', body: JSON.stringify({ sha }) }); if (r.ok) onRestore(await r.json()); else setNote('Could not load that version.') }
  return (<div className="grid gap-2">{note && <p className="text-sm text-(--muted)">{note}</p>}{items?.map(i => (<div key={i.sha} className="grp !grid-cols-[1fr_auto] items-center"><div><p className="text-sm">{i.message}</p><p className="hud-label">{new Date(i.date).toLocaleString()} · {i.sha.slice(0, 7)}</p></div><button type="button" className="hud-btn" onClick={() => restore(i.sha)}>Load</button></div>))}{items && !items.length && !note && <p className="text-sm text-(--muted)">No saved versions yet.</p>}</div>)
}
function StatsPanel() {
  const [s, setS] = useState<any>(null)
  useEffect(() => { fetch('/api/stats').then(r => r.json()).then(setS).catch(() => setS({ error: true })) }, [])
  if (!s) return <p className="text-sm text-(--muted)">Loading…</p>
  if (s.configured === false) return <p className="text-sm text-(--muted)">Stats are off. Create a free Upstash Redis database and set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. Only anonymous counters are stored: no cookies, IPs or personal data.</p>
  if (s.error) return <p className="text-sm text-red-400">Could not read stats.</p>
  const max = Math.max(1, ...s.days.map((x: any) => x.v))
  return (<div className="grid gap-5"><div className="grid grid-cols-3 gap-3">{Object.entries(s.totals).map(([k, v]) => (<div key={k} className="grp"><span className="hud-label">{k === 'view' ? 'visits' : k === 'resume' ? 'resume opens' : 'messages sent'}</span><span className="text-2xl font-semibold">{String(v)}</span></div>))}</div>
    <div className="grp"><span className="hud-label">Visits, last 14 days</span><div className="flex h-32 items-end gap-1">{s.days.map((x: any) => (<div key={x.d} title={`${x.d}: ${x.v}`} className="flex-1 rounded-t bg-(--node)" style={{ height: `${Math.max(3, (x.v / max) * 100)}%` }} />))}</div></div></div>)
}
export default function Admin() {
  const [data, setData] = useState<any>(null), [auth, setAuth] = useState<boolean | null>(null), [pw, setPw] = useState(''), [code, setCode] = useState(''), [msg, setMsg] = useState(''), [tab, setTab] = useState('profile'), [dirty, setDirty] = useState(false), [raw, setRaw] = useState(''), [busy, setBusy] = useState(false)
  const load = useCallback(async () => { const r = await fetch('/api/portfolio'); if (r.status === 401) { setAuth(false); return } if (!r.ok) { setMsg('Could not load data.'); return } setData(await r.json()); setAuth(true) }, [])
  useEffect(() => { load() }, [load])
  useEffect(() => { if (!dirty) return; const f = (e: BeforeUnloadEvent) => e.preventDefault(); addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f) }, [dirty])
  const login = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true); const r = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ password: pw, code }) }); setBusy(false); if (r.ok) { setPw(''); setMsg(''); load() } else setMsg((await r.json().catch(() => ({}))).error ?? 'Login failed.') }
  const save = useCallback(async () => { setBusy(true); setMsg('Saving…'); const r = await fetch('/api/portfolio', { method: 'PUT', body: JSON.stringify(data) }), j = await r.json().catch(() => ({})); setBusy(false); if (r.ok) { setDirty(false); setMsg(j.note ?? 'Saved.') } else setMsg(j.error ?? 'Save failed.') }, [data])
  useEffect(() => { const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); if (data && !busy) save() } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [data, busy, save])
  const upd = (key: string, v: any) => { setData({ ...data, [key]: v }); setDirty(true) }
  if (auth === null) return <main className="grid min-h-screen place-items-center font-mono text-(--node)">Authenticating…</main>
  if (!auth) return (
    <main className="grid min-h-screen place-items-center p-6"><form onSubmit={login} className="hud w-full max-w-sm space-y-4 bg-(--card) p-8">
      <h1 className="font-display text-xl uppercase tracking-widest text-(--node)">Admin access</h1>
      <label className="grid gap-1"><span className="hud-label">Password</span><input type="password" autoFocus value={pw} onChange={e => setPw(e.target.value)} className="fld" autoComplete="current-password" /></label>
      <label className="grid gap-1"><span className="hud-label">Authenticator code (if enabled)</span><input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={e => setCode(e.target.value)} className="fld" /></label>
      <p role="alert" className="min-h-5 text-sm text-red-400">{msg}</p><button disabled={busy} className="hud-btn w-full py-2">Authenticate</button></form></main>
  )
  const keys = Object.keys(data), prim = keys.filter(k => typeof data[k] !== 'object'), tabs = ['profile', ...keys.filter(k => typeof data[k] === 'object'), 'preview', 'history', 'stats', 'raw JSON']
  return (
    <main className="mx-auto max-w-4xl p-6 pb-32">
      <header className="mb-6 flex flex-wrap items-center gap-3"><h1 className="font-display text-xl uppercase tracking-widest text-(--node)">Control panel</h1>
        <a href="/" target="_blank" className="hud-btn">View site</a><button className="hud-btn" onClick={async () => { await fetch('/api/logout', { method: 'POST' }); setAuth(false); setData(null) }}>Log out</button></header>
      <div role="tablist" className="mb-6 flex flex-wrap gap-2">{tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); if (t === 'raw JSON') setRaw(JSON.stringify(data, null, 2)) }} className={`hud-btn ${tab === t ? 'on' : ''}`}>{t}</button>)}</div>
      <div className="grid gap-4">
        {tab === 'profile' && <><PhotoPanel photo={data.photo ?? ''} onChange={v => upd('photo', v)} notify={setMsg} /><ResumePanel resume={data.resume ?? ''} onChange={v => upd('resume', v)} notify={setMsg} />{prim.filter(k => k !== 'photo').map(k => <Node key={k} k={k} v={data[k]} set={v => upd(k, v)} />)}</>}
        {tab === 'raw JSON' ? <><textarea value={raw} onChange={e => setRaw(e.target.value)} rows={26} spellCheck={false} className="fld font-mono text-xs" /><button className="hud-btn self-start" onClick={() => { try { setData(JSON.parse(raw)); setDirty(true); setMsg('JSON applied. Save to publish.') } catch { setMsg('That JSON is not valid.') } }}>Apply JSON</button></>
          : tab === 'preview' ? <PreviewPanel data={data} /> : tab === 'history' ? <HistoryPanel onRestore={d => { setData(d); setDirty(true); setMsg('Version loaded. Review it, then Save & publish.') }} /> : tab === 'stats' ? <StatsPanel /> : tab === 'theme' ? <ThemePanel theme={data.theme} onChange={t => upd('theme', t)} /> : tab !== 'profile' && <Node k={tab} v={data[tab]} set={v => upd(tab, v)} />}
      </div>
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-4 border-t border-(--line) bg-(--bg)/90 px-6 py-3 backdrop-blur"><button disabled={busy || !dirty} onClick={save} className="hud-btn on disabled:opacity-40">Save &amp; publish (Ctrl+S)</button><span role="status" className="font-mono text-sm text-(--muted)">{dirty ? 'Unsaved changes. ' : ''}{msg}</span></div>
    </main>
  )
}
