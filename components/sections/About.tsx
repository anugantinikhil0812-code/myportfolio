import { P } from '@/data/portfolio'
import Reveal from '../ui/Reveal'
import T from '../ui/T'
import Heat from './Heat'
export default function About() {
  const [a, b] = P.headline
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="eyebrow"><T k="about" /></p>
        <div className="mt-4 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="d text-[clamp(2.4rem,6vw,5rem)]">{a}<br /><span className="text-(--node)">{b}</span></h2>
            <p className="mt-8 text-xl">{P.philosophy}</p><p className="mt-4 text-(--muted)">{P.focus}</p>
            <ul className="mt-10 grid grid-cols-3 gap-4">{P.stats.map(s => (<li key={s.label}><p className="d text-4xl text-(--node)">{s.value}</p><p className="text-sm text-(--muted)">{s.label}</p></li>))}</ul>
          </div>
          <ul className="grid grid-cols-2 gap-4">{P.highlights.map((h, i) => (<li key={i} className="card relative flex min-h-44 flex-col justify-between overflow-hidden p-5"><span className="eyebrow">{h.label}</span><span className="d absolute right-4 top-3 text-5xl text-(--line)" aria-hidden>0{i + 1}</span><p className="d text-xl">{h.title}</p></li>))}</ul>
        </div>
        <Heat />
      </Reveal>
    </section>
  )
}
