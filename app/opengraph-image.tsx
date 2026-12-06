import { ImageResponse } from 'next/og'
import { P } from '@/data/portfolio'
export const alt = `${P.name}, ${P.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  const t = P.theme
  return new ImageResponse(
    (<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: t.bg, color: t.fg, padding: 72 }}>
      <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: t.accent }}>PORTFOLIO</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', fontSize: 104, fontWeight: 700, lineHeight: 1 }}>{P.name}</div><div style={{ display: 'flex', fontSize: 38, marginTop: 24, opacity: 0.8 }}>{P.role}</div></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28 }}><span style={{ color: t.accent }}>{P.location}</span><span>{P.availability}</span></div>
    </div>), size)
}
