'use client'
import { useEffect, useState } from 'react'
import { P } from '@/data/portfolio'
export default function Footer() {
  const [t, setT] = useState<Date | null>(null)
  useEffect(() => { setT(new Date()); const i = setInterval(() => setT(new Date()), 30000); return () => clearInterval(i) }, [])
  const o: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' }
  const ini = P.name.split(' ').map(w => w[0]).join('')
  return (
    <footer className="border-t border-(--line)">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div><p className="d text-4xl">{ini}<span className="text-(--node)">.</span></p><p className="mt-3 max-w-sm text-(--muted)">{P.bio}</p></div>
        <div><p className="eyebrow">Explore</p><ul className="mt-3 space-y-1 text-(--muted)">{[['about', 'About'], ['projects', 'Projects'], ['timeline', 'Journey'], ['contact', 'Contact']].map(([id, l]) => (<li key={id}><a href={`#${id}`} className="hover:text-(--fg)">{l}</a></li>))}<li><a href="/cv" className="hover:text-(--fg)">Printable CV</a></li></ul></div>
        <div><p className="eyebrow">Based in</p><p className="mt-3">{P.location}</p>
          <p className="mt-3 font-mono text-sm text-(--muted)">{P.name.split(' ')[0]} time {t ? t.toLocaleTimeString('en-IN', { ...o, timeZone: 'Asia/Kolkata' }) : '--:--'} IST</p>
          <p className="font-mono text-sm text-(--muted)">Your time {t ? t.toLocaleTimeString([], o) : '--:--'}</p></div>
      </div>
      <p className="border-t border-(--line) py-5 text-center text-sm text-(--muted)">© {t ? t.getFullYear() : ''} {P.name}</p>
    </footer>
  )
}
