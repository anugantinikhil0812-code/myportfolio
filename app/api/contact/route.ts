import { NextRequest, NextResponse } from 'next/server'
const hits = new Map<string, { n: number; t: number }>() // best-effort limiter per server instance
const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
export async function POST(req: NextRequest) {
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO
  if (!key || !to) return NextResponse.json({ error: 'Contact form is not configured.' }, { status: 501 })
  let b: Record<string, unknown>; try { b = await req.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  if (b.website) return NextResponse.json({ ok: true }) // honeypot: bots fill this
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local', h = hits.get(ip), fresh = !!h && Date.now() - h.t < 3600000
  if (fresh && h!.n >= 5) return NextResponse.json({ error: 'Too many messages. Try again later.' }, { status: 429 })
  hits.set(ip, { n: fresh ? h!.n + 1 : 1, t: fresh ? h!.t : Date.now() })
  const name = clean(b.name, 100), email = clean(b.email, 200), phone = clean(b.phone, 25), company = clean(b.company, 120), reason = clean(b.reason, 80), preferred = clean(b.preferred, 30), subject = clean(b.subject, 150), msg = String(b.message ?? '').trim().slice(0, 4000)
  if (name.length < 2 || msg.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (phone && !/^[+\d][\d\s().-]{6,19}$/.test(phone))) return NextResponse.json({ error: 'Please check your name, email, phone and message.' }, { status: 422 })
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>', to: [to], reply_to: email, subject: `${reason ? reason + ': ' : ''}${subject || 'Portfolio message from ' + name}`, text: [msg, '', `From: ${name} <${email}>`, ...(phone ? [`Phone: ${phone}`] : []), ...(company ? [`Company: ${company}`] : []), ...(reason ? [`Reason: ${reason}`] : []), ...(preferred ? [`Prefers reply by: ${preferred}`] : [])].join('\n') }) })
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Could not send right now. Please email me directly.' }, { status: 502 })
}
