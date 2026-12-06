import { NextRequest, NextResponse } from 'next/server'
import fs from 'node:fs/promises'
import path from 'node:path'
import { verify } from '@/lib/session'
const FILE = 'data/portfolio.json', local = () => path.join(process.cwd(), FILE)
const gh = () => { const t = process.env.GITHUB_TOKEN, r = process.env.GITHUB_REPO; return t && r ? { url: `https://api.github.com/repos/${r}/contents/${FILE}`, branch: process.env.GITHUB_BRANCH || 'main', h: { Authorization: `Bearer ${t}`, Accept: 'application/vnd.github+json' } } : null }
const auth = (req: NextRequest) => verify(req.cookies.get('adm')?.value)
export async function GET(req: NextRequest) {
  if (!auth(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const g = gh()
  if (g) { const r = await fetch(`${g.url}?ref=${g.branch}`, { headers: g.h, cache: 'no-store' }); if (r.ok) { const j = await r.json(); return NextResponse.json(JSON.parse(Buffer.from(j.content, 'base64').toString('utf8'))) } }
  return NextResponse.json(JSON.parse(await fs.readFile(local(), 'utf8')))
}
export async function PUT(req: NextRequest) {
  if (!auth(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const text = await req.text(); if (text.length > 300000) return NextResponse.json({ error: 'Payload too large.' }, { status: 413 })
  let d: any; try { d = JSON.parse(text) } catch { return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 }) }
  const hex = /^#[0-9a-f]{6}$/i
  if (typeof d?.name !== 'string' || !d.name.trim() || !Array.isArray(d.projects) || !Array.isArray(d.stack) || !Array.isArray(d.experience) || !['bg', 'fg', 'accent', 'panel'].every(k => hex.test(d.theme?.[k])) || typeof d.sections !== 'object' || !d.projects.every((p: { images?: string[] }) => (p.images ?? []).every((x: string) => /^\/uploads\/[\w.-]+\.jpg$/.test(x))) || (d.photo && !/^\/[\w.-]+(\?v=\d+)?$/.test(d.photo)) || (d.resume && !/^(https?:\/\/\S+|\/[\w.-]+\.pdf(\?v=\d+)?)$/.test(d.resume)))
    return NextResponse.json({ error: 'Missing required fields (name, projects, stack, experience, theme colors (bg, fg, accent, panel) as #rrggbb, sections, and photo as /photo.jpg or empty, resume as a link or an uploaded PDF).' }, { status: 422 })
  const body = JSON.stringify(d, null, 2) + '\n', g = gh()
  if (g) {
    const cur = await fetch(`${g.url}?ref=${g.branch}`, { headers: g.h, cache: 'no-store' }), sha = cur.ok ? (await cur.json()).sha : undefined
    const r = await fetch(g.url, { method: 'PUT', headers: g.h, body: JSON.stringify({ message: 'Update portfolio via admin panel', content: Buffer.from(body).toString('base64'), branch: g.branch, sha }) })
    if (!r.ok) return NextResponse.json({ error: `GitHub rejected the save (${r.status}). Check GITHUB_TOKEN access to the repo.` }, { status: 502 })
    return NextResponse.json({ ok: true, via: 'github', note: 'Committed. Your host redeploys in about a minute.' })
  }
  if (process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Storage not configured. Set GITHUB_TOKEN and GITHUB_REPO.' }, { status: 500 })
  await fs.writeFile(local(), body); return NextResponse.json({ ok: true, via: 'local', note: 'Saved to data/portfolio.json.' })
}
