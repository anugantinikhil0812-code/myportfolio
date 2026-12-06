'use client'
import { useEffect, useState } from 'react'
import { Command, Moon, Palette, Sun } from 'lucide-react'
import { P } from '@/data/portfolio'
import { THEMES, ThemeColors } from '@/data/themes'
import { LANGS, tr } from '@/lib/i18n'
import { useApp } from '../ui/Providers'
const apply = (t: ThemeColors) => { const s = document.documentElement.style; s.setProperty('--tbg', t.bg); s.setProperty('--tfg', t.fg); s.setProperty('--tacc', t.accent); s.setProperty('--tpanel', t.panel) }
export default function Nav() {
  const { theme, toggleTheme, setPaletteOpen, lang, setLang } = useApp(), s = P.sections, [active, setActive] = useState(''), [open, setOpen] = useState(false), [pct, setPct] = useState(0)
  const links = [['about', 'About', s.about], ['projects', 'Projects', s.projects], ['stack', 'Stack', s.stack], ['timeline', 'Journey', s.timeline], ['contact', 'Contact', s.contact]].filter(l => l[2]).map(l => [String(l[0]), String(l[1])])
  const ini = P.name.split(' ').map(w => w[0]).join('')
  useEffect(() => {
    const f = () => { setPct(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); let c = ''; links.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) c = id }); setActive(c) }
    f(); addEventListener('scroll', f, { passive: true }); const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k)
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', k) }
  }, [])
  const pick = (t: ThemeColors | null) => { if (t) { apply(t); localStorage.setItem('pf-theme', JSON.stringify(t)) } else { apply(P.theme); localStorage.removeItem('pf-theme') } }
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-(--node)" style={{ transform: `scaleX(${pct})` }} aria-hidden />
      <nav aria-label="Primary" className="relative mx-auto flex max-w-6xl items-center gap-3 rounded-full border border-(--line) bg-(--bg)/70 py-2 pl-6 pr-2 backdrop-blur-xl">
        <a href="#home" className="d text-2xl" aria-label={`${P.name}, home`}>{ini}<span className="text-(--node)">.</span></a>
        <ul className="ml-auto hidden gap-6 font-mono text-[11px] font-semibold uppercase tracking-[.18em] md:flex">{links.map(([id, l]) => (<li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined} className={active === id ? 'text-(--node)' : 'text-(--muted) hover:text-(--fg)'}>{tr(id === 'timeline' ? 'journey' : id, lang)}</a></li>))}</ul>
        <div className="ml-auto flex items-center gap-2 md:ml-4">
          <button onClick={() => setPaletteOpen(true)} aria-label="Open command palette" className="hidden h-9 items-center gap-1 rounded-full border border-(--line) px-3 font-mono text-xs text-(--muted) sm:flex"><Command size={12} />K</button>
          <button onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Choose a color theme" className="grid h-9 w-9 place-items-center rounded-full border border-(--line)"><Palette size={15} /></button>
          <button onClick={() => setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length])} aria-label="Change language" className="hidden h-9 items-center rounded-full border border-(--line) px-3 font-mono text-xs uppercase text-(--muted) sm:flex">{lang}</button>
          <button onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} className="grid h-9 w-9 place-items-center rounded-full border border-(--line)">{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button>
          <a href="#contact" className="pill pill-w !py-2">{tr('hire', lang)}</a>
        </div>
        {open && (
          <div role="dialog" aria-label="Color themes" className="card absolute right-0 top-full mt-3 grid w-72 grid-cols-3 gap-2 !rounded-2xl p-3">
            {THEMES.map(t => (<button key={t.name} onClick={() => pick(t)} title={t.name} aria-label={t.name} className="flex h-10 overflow-hidden rounded-lg border border-(--line)"><i style={{ background: t.bg }} className="flex-1" /><i style={{ background: t.panel }} className="flex-1" /><i style={{ background: t.accent }} className="flex-1" /></button>))}
            <button onClick={() => pick(null)} className="col-span-3 mt-1 text-xs text-(--muted) underline">Reset to default</button>
          </div>
        )}
      </nav>
    </header>
  )
}
