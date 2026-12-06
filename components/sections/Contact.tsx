'use client'
import { FormEvent, useState } from 'react'
import { P } from '@/data/portfolio'
import { channels } from '@/lib/contacts'
import { useApp } from '../ui/Providers'
import Reveal from '../ui/Reveal'
import T from '../ui/T'
import { track } from '@/lib/track'
const PREF = ['Email', 'Phone call', 'WhatsApp', 'Video call']
export default function Contact() {
  const { toast } = useApp(), [err, setErr] = useState(''), [busy, setBusy] = useState(false), list = channels()
  const copy = () => navigator.clipboard.writeText(P.email).then(() => toast('Email copied'), () => toast('Copy failed. Select the address instead.'))
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget, f = new FormData(form), g = (k: string) => String(f.get(k) ?? '').trim()
    const v = { name: g('name'), email: g('email'), phone: g('phone'), company: g('company'), reason: g('reason'), preferred: g('preferred'), subject: g('subject'), message: g('message'), website: g('website') }
    if (v.name.length < 2 || v.message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { setErr('Add your name, a valid email and a message of at least 10 characters.'); return }
    if (v.phone && !/^[+\d][\d\s().-]{6,19}$/.test(v.phone)) { setErr('That phone number does not look right.'); return }
    setErr(''); setBusy(true)
    try {
      const r = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(v) })
      if (r.ok) { toast('Message sent. Thank you!'); track('contact'); form.reset() }
      else if (r.status === 501) location.href = `mailto:${P.email}?subject=${encodeURIComponent(v.subject || 'Portfolio message from ' + v.name)}&body=${encodeURIComponent(`${v.message}\n\nName: ${v.name}\nEmail: ${v.email}${v.phone ? '\nPhone: ' + v.phone : ''}${v.company ? '\nCompany: ' + v.company : ''}${v.reason ? '\nReason: ' + v.reason : ''}${v.preferred ? '\nPrefers: ' + v.preferred : ''}`)}`
      else setErr((await r.json().catch(() => ({}))).error ?? 'Could not send. Please email me directly.')
    } catch { setErr('Network error. Please email me directly.') } finally { setBusy(false) }
  }
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="card border-(--node) p-8 md:p-12">
          <p className="eyebrow">{P.openToWork ? <T k="openTo" /> : 'Say hello'}</p>
          <h2 className="d mt-3 text-[clamp(2.6rem,7vw,6rem)]">{P.openToWork ? <>Open to <span className="text-(--node)">work.</span></> : <>Let&rsquo;s <span className="text-(--node)">connect.</span></>}</h2>
          <p className="mt-4 max-w-xl text-(--muted)">{P.availability}.</p>
          <ul className="mt-6 flex flex-wrap gap-2">{P.lookingFor.map(r => (<li key={r} className="tag">{r}</li>))}</ul>
          <div className="mt-8 flex flex-wrap gap-3">{P.resume && <a href={P.resume} target="_blank" rel="noopener noreferrer" className="pill pill-p">Download resume</a>}{P.socials.linkedin && <a href={P.socials.linkedin} target="_blank" rel="noopener noreferrer" className="pill">Connect on LinkedIn</a>}</div>
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow"><T k="contact" /></p><h2 className="d mt-3 text-[clamp(2.6rem,6vw,5rem)]">Let&rsquo;s <span className="text-(--node)">talk.</span></h2>
            <p className="mt-5 text-(--muted)">Have a role or a project in mind? Reach me on any of these, or send a message.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {list.map(({ key, label, value, href, Icon }) => {
                const inner = (<><Icon size={18} className="shrink-0 text-(--node)" aria-hidden /><span className="min-w-0"><span className="eyebrow block !text-(--muted)">{label}</span><span className="block break-words text-sm">{value}</span></span></>)
                const cls = 'card flex items-center gap-3 !rounded-2xl p-4'
                return (<li key={key}>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`${cls} hover:border-(--node)`}>{inner}</a> : <div className={cls}>{inner}</div>}</li>)
              })}
            </ul>
            <button onClick={copy} className="pill mt-5"><T k="copyEmail" /></button>
          </div>
          <form onSubmit={send} noValidate className="card grid gap-3 p-6 sm:grid-cols-2 md:p-8">
            <label className="grid gap-1 text-sm">Your name *<input name="name" className="fld" autoComplete="name" /></label>
            <label className="grid gap-1 text-sm">Email *<input name="email" type="email" className="fld" autoComplete="email" /></label>
            <label className="grid gap-1 text-sm">Phone<input name="phone" type="tel" className="fld" autoComplete="tel" /></label>
            <label className="grid gap-1 text-sm">Company or college<input name="company" className="fld" autoComplete="organization" /></label>
            <label className="grid gap-1 text-sm">I am reaching out about<select name="reason" className="fld" defaultValue="">{[''].concat(P.contactReasons).map(r => (<option key={r} value={r}>{r || 'Select a reason'}</option>))}</select></label>
            <label className="grid gap-1 text-sm">Best way to reply<select name="preferred" className="fld" defaultValue="Email">{PREF.map(r => (<option key={r}>{r}</option>))}</select></label>
            <label className="grid gap-1 text-sm sm:col-span-2">Subject<input name="subject" className="fld" /></label>
            <label className="grid gap-1 text-sm sm:col-span-2">Message *<textarea name="message" rows={5} className="fld" /></label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <p role="alert" className="min-h-5 text-sm text-red-500 sm:col-span-2">{err}</p>
            <button disabled={busy} className="pill pill-p justify-self-start disabled:opacity-50 sm:col-span-2">{busy ? 'Sending…' : <T k="send" />}</button>
          </form>
        </div>
      </Reveal>
    </section>
  )
}
