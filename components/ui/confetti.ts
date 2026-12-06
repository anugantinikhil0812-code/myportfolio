export function burst(x: number, y: number) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const colors = ['#00f0ff', '#7c3aed', '#ffffff']
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('span'), a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120
    s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:6px;height:6px;border-radius:1px;background:${colors[i % 3]};pointer-events:none;z-index:95`
    document.body.append(s)
    s.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 60}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => s.remove()
  }
}
