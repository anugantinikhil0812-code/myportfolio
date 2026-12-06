import { NextRequest, NextResponse } from 'next/server'
import { kv, kvOn } from '@/lib/kv'
import { verify } from '@/lib/session'
export async function GET(req: NextRequest) {
  if (!verify(req.cookies.get('adm')?.value)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  if (!kvOn()) return NextResponse.json({ configured: false })
  const days = Array.from({ length: 14 }, (_, i) => new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10)), ev = ['view', 'resume', 'contact']
  try {
    const r = await kv([...days.map(d => ['GET', `pf:view:${d}`]), ...ev.map(e => ['GET', `pf:${e}:total`])]), n = (x: unknown) => Number(x ?? 0)
    return NextResponse.json({ configured: true, days: days.map((d, i) => ({ d, v: n(r[i].result) })), totals: Object.fromEntries(ev.map((e, i) => [e, n(r[days.length + i].result)])) })
  } catch { return NextResponse.json({ configured: true, error: true }) }
}
