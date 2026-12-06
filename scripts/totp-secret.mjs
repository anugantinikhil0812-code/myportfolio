// Run: node scripts/totp-secret.mjs   -> prints a secret for ADMIN_TOTP_SECRET and a link for your authenticator app
import crypto from 'node:crypto'
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; let bits = ''
for (const b of crypto.randomBytes(20)) bits += b.toString(2).padStart(8, '0')
let s = ''; for (let i = 0; i + 5 <= bits.length; i += 5) s += A[parseInt(bits.slice(i, i + 5), 2)]
console.log('ADMIN_TOTP_SECRET=' + s)
console.log('Add this to your authenticator app (enter the key manually, or open the link):')
console.log(`otpauth://totp/Portfolio%20Admin?secret=${s}&issuer=Portfolio`)
