import { NextRequest, NextResponse } from 'next/server'
import { verify } from '@/lib/session'
import { ghConf } from '@/lib/store'
const FILE = 'data/portfolio.json', ok = (req: NextRequest) => verify(req.cookies.get('adm')?.value)
export async function GET(req: NextRequest) {
  if (!ok(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const g = ghConf(); if (!g) return NextResponse.json({ items: [], note: 'Version history needs GitHub storage (set GITHUB_TOKEN and GITHUB_REPO). Locally, use git log.' })
  const r = await fetch(`https://api.github.com/repos/${g.repo}/commits?path=${FILE}&sha=${g.branch}&per_page=20`, { headers: g.h, cache: 'no-store' })
  if (!r.ok) return NextResponse.json({ items: [], note: 'Could not read history from GitHub.' })
  const j = (await r.json()) as { sha: string; commit: { message: string; author: { date: string } } }[]
  return NextResponse.json({ items: j.map(c => ({ sha: c.sha, message: c.commit.message.split('\n')[0], date: c.commit.author.date })) })
}
export async function POST(req: NextRequest) {
  if (!ok(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { sha } = await req.json().catch(() => ({ sha: '' })), g = ghConf()
  if (!g || typeof sha !== 'string' || !/^[0-9a-f]{7,40}$/.test(sha)) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  const r = await fetch(`https://api.github.com/repos/${g.repo}/contents/${FILE}?ref=${sha}`, { headers: g.h, cache: 'no-store' })
  if (!r.ok) return NextResponse.json({ error: 'Version not found.' }, { status: 404 })
  return NextResponse.json(JSON.parse(Buffer.from((await r.json()).content, 'base64').toString('utf8')))
}
