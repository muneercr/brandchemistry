import { useState } from 'react'
import { Icon } from './Icons'
import Reveal from './Reveal'
import { INSTAGRAM_URL, INSTAGRAM_HANDLE, FACEBOOK_URL, EMAIL } from '../data'

const SERVICES = ['Branding & Identity', 'Digital Marketing', 'Web & App Development', 'Creative Design & Content', 'SEO & Advertising']

// Enquiries are delivered to EMAIL through FormSubmit (https://formsubmit.co).
// First submission ever sends an activation email to EMAIL — click "Activate" once.
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [picked, setPicked] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggle = (s) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))

  const mailtoHref = () => {
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nInterested in: ${picked.join(', ') || '-'}\n\n${form.message}`
    return `mailto:${EMAIL}?subject=${encodeURIComponent('New enquiry from website')}&body=${encodeURIComponent(body)}`
  }

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const data = new FormData(e.target)
    if (data.get('_honey')) return // spam bot filled the hidden field
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || '-',
          interested_in: picked.join(', ') || '-',
          message: form.message || '-',
          _subject: `New enquiry from ${form.name} — Brand Chemistry website`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === 'false') throw new Error('send failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div>
          <Reveal><p className="eyebrow">Let’s Connect</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="h2 h2--xl"><span className="light">Let’s</span><br /><span className="gold">Connect.</span></h2>
          </Reveal>
          <Reveal delay={0.2}><p className="lead">Ready to turn your ideas into impact? Tell us about your project — or simply DM us today.</p></Reveal>
          <Reveal delay={0.3}>
            <ul className="contact__links">
              <li><Icon name="mail" size={20} /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><Icon name="instagram" size={20} /> <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">{INSTAGRAM_HANDLE}</a></li>
              <li><Icon name="facebook" size={20} /> <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">Brand Chemistry on Facebook</a></li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          {status === 'sent' ? (
            <div className="form form--done" role="status">
              <h3 className="gold">Thank you.</h3>
              <p>Your enquiry has been sent to our team. We’ll reply to <strong>{form.email}</strong> very soon.</p>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
              <div className="field"><label htmlFor="name">Name</label><input id="name" required placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" /></div>
              <div className="field-row">
                <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" required placeholder="you@company.com" value={form.email} onChange={set('email')} autoComplete="email" /></div>
                <div className="field"><label htmlFor="phone">Phone <span className="opt">(optional)</span></label><input id="phone" type="tel" placeholder="+91 …" value={form.phone} onChange={set('phone')} autoComplete="tel" /></div>
              </div>
              <div className="field">
                <label>I’m interested in</label>
                <div className="chips">
                  {SERVICES.map((s) => (
                    <button type="button" key={s} className={`chip ${picked.includes(s) ? 'is-on' : ''}`} onClick={() => toggle(s)} aria-pressed={picked.includes(s)}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="field"><label htmlFor="msg">Project details</label><textarea id="msg" rows="4" placeholder="Tell us about your goals…" value={form.message} onChange={set('message')} /></div>

              {status === 'error' && (
                <p className="form__error" role="alert">
                  We couldn’t send that just now. <a href={mailtoHref()}>Send it by email instead</a> or write to {EMAIL}.
                </p>
              )}

              <button className="btn btn--gold btn--full" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : <>Send message <Icon name="arrow" size={16} /></>}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
