import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { LuArrowUpRight, LuCheck, LuCopy, LuMail, LuSend } from 'react-icons/lu'
import { Section, SectionHead, Card } from '../components/ui/index.js'
import { profile } from '../data.js'
import { canSendDirect, sendDirect, gmailComposeUrl } from '../lib/contact.js'

// Picking a topic sets a matching subject line (it replaces anything already typed).
const TOPICS = [
  { label: 'Freelance project', subject: 'Freelance project inquiry' },
  { label: 'Full-time role', subject: 'Full-time role opportunity' },
  { label: 'Collaboration', subject: 'Collaboration idea' },
  { label: 'Just saying hi', subject: 'Just saying hi' },
]

const handle = u => u.replace(/\/+$/, '').split('/').pop()

export function Contact() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const [topic, setTopic] = useState(TOPICS[0].label)
  const [subject, setSubject] = useState(TOPICS[0].subject)
  const pickTopic = t => { setTopic(t.label); setSubject(t.subject) }   // always replaces whatever is in the subject
  const [sending, setSending] = useState(false)
  const submit = async e => {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    const subject = f.subject?.trim() || topic
    const text = `${f.message}\n\n\u2014 ${f.name} (${f.email})`
    if (canSendDirect) {
      setSending(true); setStatus('Sending\u2026')
      try {
        await sendDirect({ name: f.name, email: f.email, subject, message: f.message, botcheck: f.botcheck })
        form.reset(); setTopic(TOPICS[0].label); setSubject(TOPICS[0].subject)
        setStatus(`Thanks ${f.name.split(' ')[0]}! Your message is on its way. I'll reply by email soon.`)
      } catch {
        // Don't leave the visitor stuck: offer the same message in Gmail, and keep a copy on the clipboard.
        try { await navigator.clipboard.writeText(text) } catch {}
        setStatus(<>Couldn{'\u2019'}t send that right now. <a className="text-accent underline" href={gmailComposeUrl({ to: profile.email, subject, body: text })} target="_blank" rel="noopener noreferrer">Open it in Gmail</a>, or email {profile.email} (your message is copied).</>)
      } finally { setSending(false) }
      return
    }
    // No sending service configured: open Gmail with the message filled in and keep a copy on the clipboard.
    window.open(gmailComposeUrl({ to: profile.email, subject, body: text }), '_blank', 'noopener')
    try { await navigator.clipboard.writeText(text) } catch {}
    setStatus(`Opened Gmail with your message. Not using Gmail? It's copied to your clipboard. Paste it into an email to ${profile.email}.`)
  }
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {} }
  const field = 'mt-2 w-full rounded-xl border border-line bg-card2 px-4 py-3 text-[15px] outline-none placeholder:text-subtle focus:border-accent'
  const req = <span className="text-pink-500"> *</span>
  const links = [[FaGithub, 'GitHub', profile.links.github], [FaLinkedin, 'LinkedIn', profile.links.linkedin], [SiLeetcode, 'LeetCode', profile.links.leetcode]]
  const first = profile.name.split(' ')[0]
  return (
    <Section id="contact">
      <SectionHead eyebrow="Contact" title={<>Let{'\u2019'}s build something <span className="text-gradient">great</span>.</>}>
        Full-time roles, freelance projects, collaborations, or just to say hello. My inbox is open.
      </SectionHead>
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.55fr]">
        <Card className="!p-7">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Email</p>
            <p className="mt-3 break-all font-display text-xl font-semibold">{profile.email}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-4 py-2 text-sm font-medium hover:border-accent">{copied ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />}{copied ? 'Copied' : 'Copy email'}</button>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-4 py-2 text-sm font-medium hover:border-accent"><LuMail aria-hidden />Open mail app</a>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">Open to</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Freelance projects', 'Full-time roles', 'Collaborations'].map(t => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-3 py-1 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{t}</span>
              ))}
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">Elsewhere</p>
            <div className="mt-3 space-y-3">
              {links.map(([Icon, name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-line bg-card2 px-4 py-3 transition-colors hover:border-accent">
                  <Icon size={18} aria-hidden />
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{name}</span><span className="block truncate text-xs text-muted">{handle(url)}</span></span>
                  <LuArrowUpRight size={14} className="text-muted" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
            <p className="mt-auto pt-8 text-sm leading-relaxed text-muted">Based in {profile.location}. Available for freelance work alongside my full-time role. Usually replies within a day or two.</p>
          </div>
        </Card>

        <Card className="!p-7" delay={0.05}>
          <form onSubmit={submit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Name{req}<input name="name" required placeholder="Your name" className={field} /></label>
              <label className="block text-sm font-medium">Email{req}<input name="email" type="email" required placeholder="you@example.com" className={field} /></label>
            </div>
            <fieldset className="mt-4">
              <legend className="text-sm font-medium">I{'’'}m reaching out about</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {TOPICS.map(t => (
                  <button type="button" key={t.label} onClick={() => pickTopic(t)} aria-pressed={topic === t.label}
                    className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${topic === t.label ? 'border-accent bg-accent/10 text-fg' : 'border-line bg-card2 text-muted hover:text-fg'}`}>{t.label}</button>
                ))}
              </div>
            </fieldset>
            <label className="mt-4 block text-sm font-medium">Subject<input name="subject" value={subject} onChange={e => setSubject(e.target.value)} placeholder={'What\u2019s it about?'} className={field} /></label>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
            <label className="mt-4 block text-sm font-medium">Message{req}<textarea name="message" rows="6" required placeholder={`Hi ${first}, \u2026`} className={field + ' resize-y'} /></label>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-[15px] font-semibold text-bg shadow-[0_8px_30px_-8px_var(--accent)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"><LuSend aria-hidden />{sending ? 'Sending\u2026' : 'Send message'}</button>
              <a href={`mailto:${profile.email}`} className="text-sm text-muted hover:text-fg">or email me directly</a>
            </div>
            <div id="contact-status" role="status" className="mt-3 text-sm text-muted">{status}</div>
          </form>
        </Card>
      </div>
    </Section>
  )
}
