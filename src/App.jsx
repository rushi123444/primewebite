import { useState } from 'react'
import { AGENCY, SERVICES, REASONS, AUDIENCE, PACKAGES, waLink } from './content.js'
import { Icon, WhatsAppIcon } from './Icons.jsx'
import HeroScene from './HeroScene.jsx'
import ContactForm from './ContactForm.jsx'

const NAV = [['services', 'Services'], ['why', 'Why us'], ['packages', 'Packages'], ['contact', 'Contact']]

// Smooth scroll without changing the URL.
const go = (id) => (e) => {
  e.preventDefault()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}

const Wa = ({ text, className, children }) => (
  <a className={className} href={waLink(text)} target="_blank" rel="noreferrer">{children}</a>
)

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="stage" id="top">
        <header className="header">
          <a className="logo" href="#top" onClick={go('top')}>Prime<small>Content Management Agency</small></a>
          <nav className={open ? 'nav open' : 'nav'} aria-label="Main">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={(e) => { go(id)(e); setOpen(false) }}>{label}</a>)}
          </nav>
          <Wa className="btn dark top-cta">WhatsApp us ↗</Wa>
          <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </header>

        <main className="hero">
          <h1>Transform Your Content Into <em>Powerful Digital Experiences.</em></h1>
          <p className="sub">We help businesses, coaching institutes and personal brands grow their digital presence through professional video editing, creative content and social media management.</p>
          <div className="actions center">
            <Wa className="btn dark"><WhatsAppIcon /> Chat on WhatsApp</Wa>
            <a className="btn light" href="#services" onClick={go('services')}>View services</a>
          </div>

          <div className="float f1"><span className="chip plain"><Icon name="reel" /></span><b>Raw footage into ready content.</b><small>Reels, Shorts and lectures.</small></div>
          <div className="float f2"><span className="chip plain"><Icon name="plan" /></span><b>Your pages, kept active.</b><small>Planned, scheduled and published.</small></div>
          <p className="note n1">Budget-friendly<br />monthly packages.</p>
          <p className="note n2"><span>✦</span>You teach and sell.<br />We handle content.</p>

          <HeroScene />
        </main>
      </div>

      <section className="audience" aria-labelledby="aud-title">
        <h2 id="aud-title">Who we work with</h2>
        <ul>{AUDIENCE.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>

      <section id="services" className="section">
        <div className="head"><h2>Our services</h2><p>Choose one service or hand us your whole content workflow.</p></div>
        <div className="services">
          {SERVICES.map((s) => (
            <article key={s.title} className="card">
              <span className={`chip ${s.tone}`}><Icon name={s.icon} /></span>
              <h3>{s.title}</h3><p>{s.text}</p>
              <Wa text={`Hello, I want details about: ${s.title}`}>Ask about this service</Wa>
            </article>
          ))}
        </div>
      </section>

      <section id="why" className="section why">
        <div className="head"><h2>Why choose us?</h2><p>A content team that is easy to work with and fits your budget.</p></div>
        <dl>{REASONS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section id="packages" className="section">
        <div className="head"><h2>Budget-friendly packages</h2><p>Tell us your monthly workload and budget. We will send you a quote.</p></div>
        <div className="packages">
          {PACKAGES.map((p) => (
            <article key={p.name} className={p.featured ? 'plan featured' : 'plan'}>
              <h3>{p.name}</h3><p>{p.for}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <Wa className="btn" text={`Hello, please send me a quote for the ${p.name} package.`}>Get a quote</Wa>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <div>
          <h2>Let's plan your content.</h2>
          <p>Send an enquiry, call us or message us on WhatsApp.</p>
          <ul className="details">
            <li><span>Phone</span><a href={`tel:+91${AGENCY.phone}`}>+91 {AGENCY.phone}</a></li>
            <li><span>WhatsApp</span><Wa>Start a chat</Wa></li>
            <li><span>Email</span><a href={`mailto:${AGENCY.email}`}>{AGENCY.email}</a></li>
          </ul>
        </div>
        <ContactForm />
      </section>

      <footer><b>{AGENCY.name}</b><span>© {new Date().getFullYear()} All rights reserved.</span></footer>

      <Wa className="wa-float"><WhatsAppIcon /><span>WhatsApp</span></Wa>
    </>
  )
}
