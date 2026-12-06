'use client'
import { useRef } from 'react'
import { P } from '@/data/portfolio'
import { track } from '@/lib/track'
import T from './T'
export default function ResumeButton() {
  const ref = useRef<HTMLDialogElement>(null)
  if (!P.resume) return null
  const local = P.resume.startsWith('/')
  return (
    <>
      <button onClick={() => { track('resume'); if (local) ref.current?.showModal(); else window.open(P.resume, '_blank', 'noopener') }} className="pill"><T k="preview" /></button>
      <dialog ref={ref} aria-label="Resume preview" onClick={e => e.target === ref.current && ref.current?.close()} className="m-auto h-[85vh] w-[min(900px,94vw)] overflow-hidden rounded-2xl border border-(--line) bg-(--card) p-0 text-(--fg) backdrop:bg-black/60">
        <div className="flex items-center justify-between border-b border-(--line) p-3"><a href={P.resume} download className="pill !py-1.5 text-sm">Download PDF</a><button onClick={() => ref.current?.close()} className="pill !py-1.5 text-sm">Close</button></div>
        {local && <iframe src={P.resume} title="Resume" className="h-[calc(85vh-60px)] w-full" />}
      </dialog>
    </>
  )
}
