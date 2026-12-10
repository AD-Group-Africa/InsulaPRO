import { useState, type FormEvent } from 'react'
import { Link } from '../components/router'
import { CtaBand, SampleNote } from '../components/ui'
import { SITE, whatsappLink } from '../data/catalogue'

export function About() {
  return (
    <>
      <section className="section"><div className="wrap">
        <p className="crumb"><Link to="/">Home</Link> / About</p>
        <h1>About the supplier</h1>
        <SampleNote />
        <div className="grid c2" style={{ alignItems: 'start', marginTop: 8 }}>
          <div>
            <p className="lead">INSULAPRO is the working name for this prototype. The client’s confirmed company name, history and credentials will replace this placeholder text before launch — nothing below invents a founding date, certification or track record.</p>
            <h2>What we do</h2>
            <p>Supply thermal, acoustic and industrial insulation materials to building and industrial projects across Kenya: mineral wool, fibreglass, ceramic fibre, foam systems, reflective foil, roofing insulation and refractory materials.</p>
            <h2>How an enquiry works</h2>
            <ol>
              <li>Browse the catalogue and open a product, or send your application on WhatsApp.</li>
              <li>We confirm the suitable material, thickness and quantity with you.</li>
              <li>You receive a priced quotation. Only then is a price binding.</li>
              <li>Delivery is arranged to site or nearby town (arrangements to be confirmed).</li>
            </ol>
            <h2>What we need from the client to finish this page</h2>
            <ul>
              <li>Confirmed legal/trading name, logo and brand colours.</li>
              <li>Real company history, certifications and associations — with documents.</li>
              <li>Warehouse address, opening hours and delivery areas.</li>
              <li>Real phone, WhatsApp and email contacts.</li>
            </ul>
          </div>
          <img src="/images/hero-warehouse.jpg" alt="Insulation materials stacked in a warehouse" style={{ borderRadius: 16, aspectRatio: '4/3', objectFit: 'cover', width: '100%' }} />
        </div>
      </div></section>
      <CtaBand />
    </>
  )
}

function ContactForm({ heading }: { heading: string }) {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [f, setF] = useState({ name: '', phone: '', topic: 'Product enquiry', message: '' })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!f.name.trim()) errs.name = 'Please enter your name.'
    if (!f.phone.trim()) errs.phone = 'Please enter a phone or WhatsApp number.'
    else if (!/^[+()\-.\s]*\d[\d\s()\-./]{5,}$/.test(f.phone.trim())) errs.phone = 'Please enter a valid phone number.'
    if (!f.message.trim()) errs.message = 'Please write a message.'
    setErrors(errs)
    if (Object.keys(errs).length) { const id = errs.name ? 'cf-name' : errs.phone ? 'cf-phone' : 'cf-msg'; requestAnimationFrame(() => document.getElementById(id)?.focus()); return }
    setSent(true)
  }
  const err = (id: string) => errors[id] ? <p id={`cf-${id}-error`} role="alert" style={{ color: '#a11', margin: '.3rem 0 0', fontSize: '.88rem' }}>{errors[id]}</p> : null
  if (sent) return (
    <div className="success" role="status">
      <strong>Thank you — message prepared.</strong>
      <p style={{ margin: '.4rem 0' }}>This prototype has no backend, so nothing was sent. In the live site this form will email the supplier. For now, continue on WhatsApp:</p>
      <a className="btn whatsapp" href={whatsappLink(`Hello INSULAPRO, I am ${f.name || 'a customer'} (${f.phone || 'no phone given'}). Topic: ${f.topic}. ${f.message}`)} target="_blank" rel="noreferrer">Send via WhatsApp</a>
    </div>
  )
  return (
    <form className="cardform" onSubmit={submit} noValidate>
      <h2 style={{ margin: 0 }}>{heading}</h2>
      {Object.keys(errors).length > 0 && <p role="alert" className="sample-note" style={{ margin: 0 }}>Please fix the highlighted fields. Your text is kept.</p>}
      <div className="formgrid c2">
        <div className="field"><label htmlFor="cf-name">Your name *</label><input id="cf-name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-error' : undefined} value={f.name} onChange={e => { setF({ ...f, name: e.target.value }); setErrors(p => ({ ...p, name: '' })) }} autoComplete="name" />{err('name')}</div>
        <div className="field"><label htmlFor="cf-phone">Phone / WhatsApp *</label><input id="cf-phone" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'cf-phone-error' : undefined} type="tel" value={f.phone} onChange={e => { setF({ ...f, phone: e.target.value }); setErrors(p => ({ ...p, phone: '' })) }} autoComplete="tel" />{err('phone')}</div>
      </div>
      <div className="field"><label htmlFor="cf-topic">Topic</label>
        <select id="cf-topic" value={f.topic} onChange={e => setF({ ...f, topic: e.target.value })}>
          <option>Product enquiry</option><option>Quotation follow-up</option><option>Delivery</option><option>Technical advice</option><option>Other</option>
        </select></div>
      <div className="field"><label htmlFor="cf-msg">Message *</label><textarea id="cf-msg" required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-message-error' : undefined} rows={5} value={f.message} onChange={e => { setF({ ...f, message: e.target.value }); setErrors(p => ({ ...p, message: '' })) }} placeholder="Tell us the material, size or job you need help with…" />{err('message')}</div>
      <button className="btn" type="submit">Send message</button>
      <p style={{ fontSize: '.85rem', color: 'var(--muted)', margin: 0 }}>Prototype only: this form does not send email yet.</p>
    </form>
  )
}

export function Contact() {
  return (
    <section className="section"><div className="wrap">
      <p className="crumb"><Link to="/">Home</Link> / Contact</p>
      <h1>Contact us</h1>
      <p className="lead">Call, WhatsApp or send a message. Contact details below are placeholders until the client confirms real ones.</p>
      <div className="grid c2" style={{ alignItems: 'start', marginTop: 20 }}>
        <div>
          <div className="card"><div className="body">
            <h3>Visit / call (placeholder)</h3>
            <p>{SITE.location}<br />{SITE.hours}</p>
            <p>Phone: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a><br />Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <a className="btn whatsapp" href={whatsappLink('Hello INSULAPRO, I would like to enquire about insulation materials.')} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn ghost" href={SITE.phoneHref}>Call now</a>
            </div>
          </div></div>
          <p className="sample-note">Placeholder contact details — replace with the client’s confirmed phone, WhatsApp number, email and address before launch.</p>
        </div>
        <ContactForm heading="Send a message" />
      </div>
    </div></section>
  )
}
