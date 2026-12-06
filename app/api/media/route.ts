import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { verify } from '@/lib/session'
import { saveFile } from '@/lib/store'
export async function POST(req: NextRequest) {
  if (!verify(req.cookies.get('adm')?.value)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const text = await req.text(); if (text.length > 900000) return NextResponse.json({ error: 'Image is too large after resizing.' }, { status: 413 })
  let image: unknown; try { image = JSON.parse(text).image } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  const m = typeof image === 'string' ? image.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/) : null
  if (!m) return NextResponse.json({ error: 'Only JPEG data is accepted.' }, { status: 400 })
  const buf = Buffer.from(m[1], 'base64'); if (buf.length < 1000 || buf[0] !== 0xff || buf[1] !== 0xd8) return NextResponse.json({ error: 'That is not a valid JPEG.' }, { status: 400 })
  const name = `${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}.jpg`
  const r = await saveFile(`public/uploads/${name}`, buf, 'Add project image via admin panel')
  return r.ok ? NextResponse.json({ ok: true, path: `/uploads/${name}` }) : NextResponse.json({ error: r.error }, { status: r.status })
}
