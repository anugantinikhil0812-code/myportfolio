import { P } from '@/data/portfolio'
import Reveal from '../ui/Reveal'
import T from '../ui/T'
export default function Timeline() {
  const items = [...P.experience.map(e => ({ tag: e.when, t: e.what, n: e.where })), { tag: 'Education', t: P.education, n: P.location }, ...P.projects.map(p => ({ tag: 'Project', t: p.title, n: p.impact }))]
  return (
    <section id="timeline" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="eyebrow"><T k="journey" /></p>
        <h2 className="d mt-4 text-[clamp(3rem,7vw,6rem)]">Where I&rsquo;ve <span className="text-(--node)">been.</span></h2>
        <ol tabIndex={0} aria-label="Journey, scroll sideways" className="snap mt-10">{items.map((it, i) => (<li key={i} className="card w-72 p-6"><p className="eyebrow">{it.tag} →</p><h3 className="d mt-3 text-3xl">{it.t}</h3><p className="mt-3 text-sm text-(--muted)">{it.n}</p></li>))}</ol>
      </Reveal>
    </section>
  )
}
