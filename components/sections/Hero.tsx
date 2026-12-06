'use client'
import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { P } from '@/data/portfolio'
import ResumeButton from '../ui/ResumeButton'
import T from '../ui/T'
export default function Hero() {
  const [first, ...rest] = P.name.split(' '), last = rest.join(' '), ini = P.name.split(' ').map(w => w[0]).join(''), [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % P.tags.length), 2400); return () => clearInterval(t) }, [])
  const socials = [[Github, 'GitHub', P.socials.github], [Linkedin, 'LinkedIn', P.socials.linkedin], [Twitter, 'X', P.socials.x], [Mail, 'Email', P.email ? `mailto:${P.email}` : '']] as const
  const socialLinks = socials.filter(([, , href]) => href)
  const facts = [['Studying', P.education], ['Building', P.projects[0]?.title.split(':')[0] ?? ''], ['Open to', P.lookingFor[0] ?? '']]
  return (
    <section id="home" className="grid min-h-screen md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-center px-6 pb-16 pt-32 md:pl-[max(1.5rem,calc((100vw-72rem)/2))] md:pr-12">
        <p className="eyebrow">● {P.tags[i]}{P.openToWork && ' · Open to work'}</p>
        <p className="d mt-8 text-3xl text-(--muted)"><T k="hey" /></p>
        <h1 className="d text-[clamp(2.6rem,7vw,5.5rem)] uppercase">{first}<br /><span className="text-(--node)">{last}.</span></h1>
        <div className="card mt-8 grid max-w-xl gap-5 p-6 sm:grid-cols-3">{facts.map(([k, v]) => (<div key={k}><p className="eyebrow">{k}</p><p className="d mt-1 text-xl">{v}</p></div>))}</div>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#projects" className="pill pill-p"><T k="viewProjects" /></a><ResumeButton /><a href="#contact" className="pill"><T k="hire" /></a></div>
        {socialLinks.length > 0 && <ul className="mt-8 flex gap-3">{socialLinks.map(([Icon, label, href]) => (<li key={label}><a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center rounded-full border border-(--line) hover:border-(--fg)"><Icon size={18} /></a></li>))}</ul>}
      </div>
      <div className="relative grid min-h-[560px] place-items-center overflow-hidden bg-(--node) p-6 pt-28 text-black md:min-h-screen">
        <div className="absolute inset-0 opacity-20" aria-hidden style={{ backgroundImage: 'radial-gradient(#000 1.2px,transparent 1.2px)', backgroundSize: '18px 18px' }} />
        <div className="absolute left-4 top-28 z-10 -rotate-[4deg] rounded-2xl bg-[#f3f1ec] p-4 shadow-2xl md:left-10"><p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-(--wine)">{P.location}</p><p className="d mt-1 max-w-52 text-2xl">{P.role.split('•')[0].trim()}</p></div>
        <div className="relative aspect-[3/4] w-[min(72%,360px)] overflow-hidden rounded-[2rem] border-[10px] border-(--wine) bg-(--wine)">
          {P.photo ? <img src={P.photo} alt={`Portrait of ${P.name}`} width={720} height={720} fetchPriority="high" className="h-full w-full object-cover" /> : <div className="d grid h-full place-items-center text-8xl text-[#f6f1e6]/90" aria-hidden>{ini}</div>}
        </div>
        <ul className="absolute right-3 top-1/2 hidden -translate-y-1/2 flex-col gap-3 sm:flex">{P.tags.slice(0, 3).map(t => (<li key={t} className="rounded-full bg-(--wine) px-3 py-5 font-mono text-xs uppercase tracking-[.25em] text-[#f6f1e6] [writing-mode:vertical-rl]">{t}</li>))}</ul>
      </div>
    </section>
  )
}
