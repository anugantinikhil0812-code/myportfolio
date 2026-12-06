'use client'
import { motion } from 'framer-motion'
import { Command, FolderGit2, Home, Mail, SunMoon, Terminal as Term } from 'lucide-react'
import { useApp } from '../ui/Providers'
export default function Dock() {
  const { setPaletteOpen, toggleTheme } = useApp()
  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const items = [{ i: Home, l: 'Home', f: go('home') }, { i: FolderGit2, l: 'Projects', f: go('projects') }, { i: Term, l: 'Terminal', f: go('terminal') }, { i: Mail, l: 'Contact', f: go('contact') }, { i: Command, l: 'Command palette', f: () => setPaletteOpen(true) }, { i: SunMoon, l: 'Toggle theme', f: toggleTheme }]
  return (
    <nav aria-label="Quick navigation" className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-2xl border border-(--line) bg-(--card)/70 p-2 backdrop-blur-xl">
      {items.map(({ i: Icon, l, f }) => (<motion.button key={l} onClick={f} aria-label={l} title={l} whileHover={{ scale: 1.35, y: -6 }} whileTap={{ scale: .95 }} className="grid h-11 w-11 place-items-center rounded-xl"><Icon size={20} /></motion.button>))}
    </nav>
  )
}
