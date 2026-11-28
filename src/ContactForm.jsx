import { useState } from 'react'
import { AGENCY, SERVICES, waLink } from './content.js'

const EMPTY = { name: '', phone: '', email: '', service: SERVICES[0].title, message: '', website: '' }

export default function ContactForm() {
  const [data, setData] = useState(EMPTY)
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const set = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const summary = () =>
    `New enquiry\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || '-'}\nService: ${data.service}\nMessage: ${data.message || '-'}`

  async function submit(e) {
    e.preventDefault()
    setStatus({ type: 'busy', text: 'Sending your enquiry' })
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const out = await res.json()
      if (!res.ok || !out.ok) throw new Error(out.error)
      setData(EMPTY)
      setStatus({ type: 'ok', text: 'Enquiry sent. We will contact you soon.' })
    } catch (err) {
      const known = err.message && !/JSON|fetch|Unexpected/i.test(err.message)
      setStatus({ type: 'error', text: known ? err.message : 'The enquiry could not be sent. Please send it on WhatsApp instead.' })
    }
  }

  function sendWhatsApp(e) {
    if (!e.currentTarget.form.reportValidity()) return
    window.open(waLink(summary()), '_blank', 'noopener')
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" value={data.name} onChange={set} required maxLength={80} autoComplete="name" /></label>
      <label>Phone number<input name="phone" type="tel" value={data.phone} onChange={set} required pattern="[0-9+\s\-]{10,16}" title="Enter a valid phone number" autoComplete="tel" /></label>
      <label>Email (optional)<input name="email" type="email" value={data.email} onChange={set} maxLength={120} autoComplete="email" /></label>
      <label>Service<select name="service" value={data.service} onChange={set}>{SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}</select></label>
      <label className="wide">Message<textarea name="message" rows="4" value={data.message} onChange={set} maxLength={1500} /></label>
      <input className="trap" name="website" value={data.website} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide actions">
        <button className="btn dark" disabled={status.type === 'busy'}>Send enquiry</button>
        <button type="button" className="btn light" onClick={sendWhatsApp}>Send on WhatsApp</button>
      </div>
      <p className={`wide status ${status.type}`} role="status">{status.text}</p>
      <p className="wide fine">You can also email <a href={`mailto:${AGENCY.email}`}>{AGENCY.email}</a>.</p>
    </form>
  )
}
