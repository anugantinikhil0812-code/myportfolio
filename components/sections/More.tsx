import { P } from '@/data/portfolio'
import Reveal from '../ui/Reveal'
import { slug } from '@/lib/slug'
const Sec = ({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="mx-auto max-w-6xl px-6 py-24"><Reveal><p className="eyebrow">{eyebrow}</p><h2 className="d mt-4 text-[clamp(2.6rem,6vw,5rem)]">{title}</h2><div className="mt-10">{children}</div></Reveal></section>
)
const Lnk = ({ href, t }: { href?: string; t: string }) => (href ? <a href={href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-(--node)">{t} ↗</a> : null)
export default function More() {
  return (
    <>
      {P.achievements.length > 0 && <Sec id="credentials" eyebrow="Recognition · Learning" title="Credentials & milestones."><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{P.achievements.map((a, i) => (<div key={i} className="card flex flex-col p-6"><p className="eyebrow">{a.year}</p><h3 className="d mt-3 text-3xl">{a.title}</h3><p className="mt-3 flex-1 text-(--muted)">{a.detail}</p><Lnk href={a.link} t="View" /></div>))}</div></Sec>}
      {P.events.length > 0 && <Sec id="events" eyebrow="Communities · Speaking · Events" title="Events & talks."><ul className="divide-y divide-(--line)">{P.events.map((e, i) => (<li key={i} className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]"><p className="eyebrow">{e.date}</p><div><h3 className="d text-2xl">{e.title}</h3><p className="mt-1 text-(--muted)">{e.detail}</p><Lnk href={e.link} t="Read more" /></div></li>))}</ul></Sec>}
      {P.articles.length > 0 && <Sec id="articles" eyebrow="Writing" title="Articles."><div className="grid gap-4 md:grid-cols-2">{P.articles.map((a, i) => (<div key={i} className="card flex flex-col p-6"><p className="eyebrow">{a.source} · {a.date}</p><h3 className="d mt-3 text-3xl">{a.title}</h3><p className="mt-3 flex-1 text-(--muted)">{a.summary}</p><Lnk href={a.link} t="Read article" /></div>))}</div></Sec>}
      {P.testimonials.length > 0 && <Sec id="testimonials" eyebrow="Testimonials" title="Kind words."><div className="grid gap-4 md:grid-cols-2">{P.testimonials.map((t, i) => (<figure key={i} className="card p-6"><blockquote className="text-lg">&ldquo;{t.quote}&rdquo;</blockquote><figcaption className="mt-4"><b className="font-semibold">{t.name}</b><span className="text-(--muted)"> · {t.role}</span></figcaption></figure>))}</div></Sec>}
      {P.posts.length > 0 && <Sec id="writing" eyebrow="Learning log" title="Notes & posts."><div className="grid gap-4 md:grid-cols-2">{P.posts.map(p => (<a key={p.title} href={`/blog/${slug(p.title)}`} className="card block p-6 hover:border-(--node)"><p className="eyebrow">{p.date}</p><h3 className="d mt-3 text-2xl">{p.title}</h3><p className="mt-3 text-(--muted)">{p.summary}</p></a>))}</div></Sec>}
    </>
  )
}
