import { NextRequest, NextResponse } from 'next/server'
import { kv, kvOn } from '@/lib/kv'
const EVENTS = ['view', 'resume', 'contact']
/** Privacy-friendly counters only: no cookies, no IPs, no personal data. */
export async function POST(req: NextRequest) {
  if (!kvOn()) return new NextResponse(null, { status: 204 })
  const b = await req.json().catch(() => ({})), e = String(b.e)
  if (!EVENTS.includes(e)) return NextResponse.json({ error: 'bad event' }, { status: 400 })
  const day = new Date().toISOString().slice(0, 10)
  await kv([['INCR', `pf:${e}:total`], ['INCR', `pf:${e}:${day}`], ['EXPIRE', `pf:${e}:${day}`, 5184000]]).catch(() => {})
  return new NextResponse(null, { status: 204 })
}
