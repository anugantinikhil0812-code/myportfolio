'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'
import { Lang, LANGS } from '@/lib/i18n'
type Theme = 'dark' | 'light'
type Ctx = { theme: Theme; toggleTheme: () => void; lang: Lang; setLang: (l: Lang) => void; recruiter: boolean; setRecruiter: (v: boolean) => void; paletteOpen: boolean; setPaletteOpen: (v: boolean | ((o: boolean) => boolean)) => void; toast: (m: string) => void }
const C = createContext<Ctx>(null!)
export const useApp = () => useContext(C)
export default function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark'), [lang, setLangS] = useState<Lang>('en'), [recruiter, setRecruiter] = useState(false), [paletteOpen, setPaletteOpen] = useState(false), [msg, setMsg] = useState('')
  useEffect(() => { const t = localStorage.getItem('theme'); if (t === 'dark' || t === 'light') setTheme(t); const l = localStorage.getItem('pf-lang') as Lang | null; if (l && LANGS.includes(l)) { setLangS(l); document.documentElement.lang = l } }, [])
  const apply = (t: Theme) => { setTheme(t); document.documentElement.dataset.theme = t; localStorage.setItem('theme', t) }
  const setLang = (l: Lang) => { setLangS(l); document.documentElement.lang = l; localStorage.setItem('pf-lang', l) }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen(o => !o) } }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])
  const toast = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2200) }
  return (
    <C.Provider value={{ theme, toggleTheme: () => apply(theme === 'dark' ? 'light' : 'dark'), lang, setLang, recruiter, setRecruiter, paletteOpen, setPaletteOpen, toast }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <div role="status" aria-live="polite" className={`fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-lg bg-(--fg) px-4 py-2 text-sm text-(--bg) transition-opacity ${msg ? 'opacity-100' : 'opacity-0'}`}>{msg}</div>
    </C.Provider>
  )
}
