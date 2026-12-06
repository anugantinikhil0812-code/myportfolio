'use client'
import { useEffect, useRef } from 'react'
export default function ParticleNet() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, h = 0, raf = 0; const m = { x: -999, y: -999 }
    const p = Array.from({ length: innerWidth < 700 ? 35 : 70 }, () => ({ x: Math.random() * 1000, y: Math.random() * 800, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }))
    const rs = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }; rs(); addEventListener('resize', rs)
    const mv = (e: MouseEvent) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top }; addEventListener('mousemove', mv)
    const ck = () => p.forEach(a => { const dx = a.x - m.x, dy = a.y - m.y, d = Math.hypot(dx, dy) || 1; if (d < 220) { a.vx += (dx / d) * 2; a.vy += (dy / d) * 2 } }); addEventListener('click', ck)
    const loop = () => {
      x.clearRect(0, 0, w, h); const col = getComputedStyle(document.documentElement).getPropertyValue('--node').trim()
      p.forEach((a, i) => {
        const dx = m.x - a.x, dy = m.y - a.y, d = Math.hypot(dx, dy) || 1; if (d < 200) { a.vx += (dx / d) * .02; a.vy += (dy / d) * .02 }
        a.vx *= .99; a.vy *= .99; a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1
        x.fillStyle = col; x.fillRect(a.x, a.y, 2, 2)
        for (let j = i + 1; j < p.length; j++) { const b = p[j], e = Math.hypot(a.x - b.x, a.y - b.y); if (e < 120) { x.strokeStyle = col; x.globalAlpha = 1 - e / 120; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); x.globalAlpha = 1 } }
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('mousemove', mv); removeEventListener('click', ck) }
  }, [])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full opacity-60" />
}
