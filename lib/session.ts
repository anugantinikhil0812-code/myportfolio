import crypto from 'node:crypto'
const secret = () => process.env.SESSION_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'dev-secret-change-me')
const mac = (b: string) => crypto.createHmac('sha256', secret()).update(b).digest('hex')
export const configured = () => !!secret() && !!(process.env.ADMIN_PASSWORD || process.env.NODE_ENV !== 'production')
export const sign = (ttlMs: number) => { const e = String(Date.now() + ttlMs); return e + '.' + mac(e) }
export function verify(t?: string) {
  if (!t || !secret()) return false
  const [e, s] = t.split('.'); if (!e || !s) return false
  const ok = mac(e); return s.length === ok.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(ok)) && Number(e) > Date.now()
}
export const passwordOk = (p: string) => {
  const want = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV !== 'production' ? 'admin' : '')
  if (!want) return false
  const h = (x: string) => crypto.createHash('sha256').update(x).digest()
  return crypto.timingSafeEqual(h(p), h(want))
}
