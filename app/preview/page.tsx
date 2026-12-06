'use client'
import { useEffect, useState } from 'react'
import { P } from '@/data/portfolio'
import Home from '@/components/Home'
/** Renders the site with the unsaved draft that the admin panel stored for this browser tab. */
export default function Preview() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    try {
      const d = sessionStorage.getItem('pf-draft')
      if (d) { const j = JSON.parse(d); Object.assign(P, j); const s = document.documentElement.style, t = j.theme; if (t) { s.setProperty('--tbg', t.bg); s.setProperty('--tfg', t.fg); s.setProperty('--tacc', t.accent); s.setProperty('--tpanel', t.panel) } }
    } catch { /* fall back to the saved site */ }
    setOk(true)
  }, [])
  return ok ? <Home /> : null
}
