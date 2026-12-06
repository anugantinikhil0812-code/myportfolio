import { P } from '@/data/portfolio'
export default function Marquee() {
  const items = P.stack.flatMap(g => g.items)
  return (<div className="mq" aria-hidden="true"><div>{[0, 1].map(k => items.map(i => (<span key={`${k}-${i}`} className="d rounded-full border border-(--line) bg-(--card) px-5 py-2.5 text-lg">{i}</span>)))}</div></div>)
}
