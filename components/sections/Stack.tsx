import { P } from '@/data/portfolio'
import Reveal from '../ui/Reveal'
import T from '../ui/T'
export default function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="eyebrow"><T k="stack" /></p>
        <h2 className="d mt-4 text-[clamp(3rem,7vw,6rem)]">What I work <span className="text-(--node)">with.</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{P.stack.map(g => (<div key={g.name} className="card p-6"><h3 className="eyebrow">{g.name}</h3><ul className="mt-4 space-y-2">{g.items.map(i => (<li key={i} className="d text-2xl">{i}</li>))}</ul></div>))}</div>
      </Reveal>
    </section>
  )
}
