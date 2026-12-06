import { NextRequest, NextResponse } from 'next/server'
import { configured, passwordOk, sign } from '@/lib/session'
import { totpOk } from '@/lib/totp'
const tries = new Map<string, { n: number; t: number }>() // best-effort limiter (per server instance)
export async function POST(req: NextRequest) {
  if (!configured()) return NextResponse.json({ error: 'Server is missing ADMIN_PASSWORD or SESSION_SECRET.' }, { status: 500 })
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local', r = tries.get(ip)
  if (r && Date.now() - r.t < 900000 && r.n >= 5) return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 })
  const { password, code } = await req.json().catch(() => ({ password: '', code: '' })), secret = process.env.ADMIN_TOTP_SECRET
  if (typeof password !== 'string' || !passwordOk(password) || (secret && !totpOk(String(code ?? '').trim(), secret))) { tries.set(ip, { n: (r && Date.now() - r.t < 900000 ? r.n : 0) + 1, t: Date.now() }); return NextResponse.json({ error: 'Wrong password or code.' }, { status: 401 }) }
  tries.delete(ip)
  const res = NextResponse.json({ ok: true })
  res.cookies.set('adm', sign(8 * 3600 * 1000), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 8 * 3600 })
  return res
}
