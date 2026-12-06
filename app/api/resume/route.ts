import { NextRequest, NextResponse } from 'next/server'
import { verify } from '@/lib/session'
import { saveFile } from '@/lib/store'
export async function POST(req: NextRequest) {
  if (!verify(req.cookies.get('adm')?.value)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const buf = Buffer.from(await req.arrayBuffer())
  if (buf.length > 4e6) return NextResponse.json({ error: 'PDF is over 4 MB.' }, { status: 413 })
  if (buf.length < 200 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') return NextResponse.json({ error: 'That is not a valid PDF.' }, { status: 400 })
  const r = await saveFile('public/resume.pdf', buf, 'Update resume via admin panel')
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: r.error }, { status: r.status })
}
