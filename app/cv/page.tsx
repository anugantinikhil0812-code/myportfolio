import { P } from '@/data/portfolio'
import PrintButton from '@/components/ui/PrintButton'
export const metadata = { title: `${P.name} | CV`, robots: { index: false } }
const H = ({ t }: { t: string }) => <h2 className="mb-2 mt-7 border-b border-black/20 pb-1 text-sm font-bold uppercase tracking-widest">{t}</h2>
export default function CV() {
  return (
    <div className="min-h-screen bg-white text-black">
      <main className="mx-auto max-w-3xl p-10 text-[15px] leading-relaxed print:p-0">
        <div className="mb-6 flex justify-end print:hidden"><PrintButton /></div>
        <h1 className="text-3xl font-bold">{P.name}</h1><p>{P.role}</p>
        <p className="text-sm">{P.email} | {P.location} | {P.socials.github}</p>
        <H t="Summary" /><p>{P.bio}</p>
        <H t="Education" /><p>{P.education}, {P.location}</p>
        {P.experience.length > 0 && (<><H t="Experience" />{P.experience.map((e, i) => (<p key={i}><b>{e.what}</b>, {e.where} ({e.when})</p>))}</>)}
        <H t="Projects" />
        {P.projects.map(p => (<div key={p.slug} className="mb-4 break-inside-avoid"><p><b>{p.title}</b> | {p.stack.join(', ')}</p><p>{p.hook}</p><ul className="ml-5 list-disc">{p.challenges.map(c => (<li key={c.t}>{c.s}</li>))}</ul></div>))}
        <H t="Skills" />{P.stack.map(g => (<p key={g.name}><b>{g.name}:</b> {g.items.join(', ')}</p>))}
        {P.achievements.length > 0 && (<><H t="Achievements" />{P.achievements.map((a, i) => (<p key={i}><b>{a.title}</b> ({a.year}). {a.detail}</p>))}</>)}
      </main>
    </div>
  )
}
