import crypto from 'node:crypto'
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
function decode(s: string) {
  let bits = ''; for (const c of s.replace(/=+$/, '').toUpperCase()) { const i = B32.indexOf(c); if (i < 0) return null; bits += i.toString(2).padStart(5, '0') }
  const out: number[] = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2)); return Buffer.from(out)
}
/** RFC 6238 TOTP check (30 s step, 6 digits, +/- 1 step of clock drift). */
export function totpOk(code: string, secret: string) {
  const k = decode(secret); if (!k || !/^\d{6}$/.test(code)) return false
  const step = Math.floor(Date.now() / 30000)
  for (const w of [-1, 0, 1]) {
    const b = Buffer.alloc(8); b.writeBigUInt64BE(BigInt(step + w))
    const h = crypto.createHmac('sha1', k).update(b).digest(), o = h[19] & 15
    const n = (((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1000000
    if (String(n).padStart(6, '0') === code) return true
  }
  return false
}
