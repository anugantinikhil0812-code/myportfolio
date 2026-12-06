'use client'
import { useEffect, useRef, useState } from 'react'
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null), [label, setLabel] = useState(''), [big, setBig] = useState(false)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let tx = -100, ty = -100, cx = -100, cy = -100, raf = 0
    const mv = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY; const t = e.target as HTMLElement
      setLabel(t.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''); setBig(!!t.closest('a,button,input,textarea'))
    }
    const loop = () => { cx += (tx - cx) * .18; cy += (ty - cy) * .18; if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop) }
    addEventListener('mousemove', mv); loop()
    return () => { removeEventListener('mousemove', mv); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[85] hidden [@media(pointer:fine)]:block">
      <div className={`-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full border border-(--node) font-mono text-[10px] uppercase text-(--node) transition-all duration-200 ${label ? 'h-10 min-w-24 bg-(--bg)/80 px-3 backdrop-blur' : big ? 'h-12 w-12' : 'h-8 w-8'}`}>{label}</div>
    </div>
  )
}
