import { notFound } from 'next/navigation'
import { P } from '@/data/portfolio'
import { slug } from '@/lib/slug'
export function generateStaticParams() { return P.posts.map(p => ({ slug: slug(p.title) })) }
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: s } = await params, p = P.posts.find(x => slug(x.title) === s)
  if (!p) notFound()
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <a href="/" className="pill !py-1.5 text-sm">← Back to portfolio</a>
      <p className="eyebrow mt-10">{p.date}</p>
      <h1 className="d mt-2 text-4xl md:text-5xl">{p.title}</h1>
      {p.body.split(/\n{2,}/).map((para, i) => (<p key={i} className="mt-5 whitespace-pre-line text-lg text-(--muted)">{para}</p>))}
    </main>
  )
}
