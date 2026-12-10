import { useMemo, useState, type FormEvent } from 'react'
import { Link } from '../components/router'
import { CATEGORIES, PRODUCTS, SITE, whatsappLink } from '../data/catalogue'

interface Line { product: string; qty: string }

const PHONE_RE = /^[+()\-.\s]*\d[\d\s()\-./]{5,}$/

export default function Quote() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [f, setF] = useState({ name: '', company: '', phone: '', email: '', location: '', application: 'Roofing', deadline: 'Flexible', notes: '' })
  const [lines, setLines] = useState<Line[]>([{ product: '', qty: '1' }])
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setErrors(prev => ({ ...prev, [k]: '' })) }

  const validLines = useMemo(() => {
    return lines
      .map(l => ({ product: l.product.trim(), qty: Number(l.qty) }))
      .filter(l => l.product && Number.isFinite(l.qty) && l.qty >= 1)
  }, [lines])

  const waText = () => {
    const items = validLines.length
      ? validLines.map((l, i) => `${i + 1}. ${l.product} x ${l.qty}`).join('\n')
      : lines.filter(l => l.product.trim()).map((l, i) => `${i + 1}. ${l.product.trim()} x ${l.qty.trim() || '—'}`).join('\n') || 'To be discussed'
    const parts = [
      'Hello INSULAPRO, quotation request:',
      `Name: ${f.name.trim() || '—'}${f.company.trim() ? ` (${f.company.trim()})` : ''}`,
      `Phone: ${f.phone.trim() || '—'}`,
      ...(f.email.trim() ? [`Email: ${f.email.trim()}`] : []),
      `Delivery town: ${f.location.trim() || '—'}`,
      `Application: ${f.application}`,
      `Deadline: ${f.deadline}`,
      'Items:',
      items,
      `Notes: ${f.notes.trim() || '—'}`,
    ]
    return parts.join('\n')
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!f.name.trim()) e.name = 'Please enter your name.'
    if (!f.phone.trim()) e.phone = 'Please enter a phone or WhatsApp number.'
    else if (!PHONE_RE.test(f.phone.trim())) e.phone = 'Please enter a valid phone number (digits, optional +254).'
    if (!f.location.trim()) e.location = 'Please enter the delivery town or site location.'
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address, or leave this blank.'
    if (!lines.length) e.lines = 'Please add at least one item.'
    else {
      const badQty = lines.findIndex(l => l.product.trim() && (!Number.isFinite(Number(l.qty)) || Number(l.qty) < 1))
      if (badQty >= 0) e[`qty-${badQty}`] = 'Quantity must be 1 or more.'
      if (!lines.some(l => l.product.trim())) e.lines = 'Please add at least one product or material.'
    }
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const targetId = e.name ? 'q-name' : e.phone ? 'q-phone' : e.email ? 'q-email' : e.location ? 'q-loc' : Object.keys(e).find(k => k.startsWith('qty-')) || 'line-0'
      requestAnimationFrame(() => document.getElementById(targetId)?.focus())
      return
    }
    setSent(true)
  }

  const err = (id: string) => errors[id] ? <p id={`${id}-error`} role="alert" style={{ color: '#a11', margin: '.3rem 0 0', fontSize: '.88rem' }}>{errors[id]}</p> : null

  return (
    <section className="section"><div className="wrap">
      <p className="crumb"><Link to="/">Home</Link> / Request a quotation</p>
      <h1>Request a quotation</h1>
      <p className="lead">List the materials and quantities you need. We reply with a priced quotation — sample prices on this site are never binding. Fields marked * are required.</p>
      <p className="sample-note" role="note">Prototype form: submitting shows a confirmation screen but does not send data anywhere yet. Use the WhatsApp button to send this request today.</p>
      {sent ? (
        <div className="success" role="status" style={{ marginTop: 16 }}>
          <h2 style={{ marginTop: 0 }}>Request prepared — one more step</h2>
          <p>Your quotation request is ready for {f.name.trim() || 'you'}. This prototype has no email backend yet, so please send it on WhatsApp to complete the request:</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a className="btn whatsapp" href={whatsappLink(waText())} target="_blank" rel="noreferrer">Send request on WhatsApp</a>
            <button className="btn ghost" onClick={() => setSent(false)}>Edit request</button>
          </div>
          <p style={{ marginTop: 12 }}>Prefer email? Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> (placeholder address).</p>
        </div>
      ) : (
        <form className="cardform" onSubmit={submit} noValidate style={{ marginTop: 16 }}>
          {Object.keys(errors).length > 0 && <p role="alert" className="sample-note" style={{ margin: 0 }}>Please fix the highlighted fields. Your entries are kept.</p>}
          <div className="formgrid c2">
            <div className="field"><label htmlFor="q-name">Your name *</label><input id="q-name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} value={f.name} onChange={set('name')} autoComplete="name" />{err('name')}</div>
            <div className="field"><label htmlFor="q-company">Company</label><input id="q-company" value={f.company} onChange={set('company')} autoComplete="organization" /></div>
            <div className="field"><label htmlFor="q-phone">Phone / WhatsApp *</label><input id="q-phone" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="07… or +254…" />{err('phone')}</div>
            <div className="field"><label htmlFor="q-email">Email</label><input id="q-email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} type="email" value={f.email} onChange={set('email')} autoComplete="email" />{err('email')}</div>
            <div className="field"><label htmlFor="q-loc">Delivery town / site location *</label><input id="q-loc" required aria-invalid={!!errors.location} aria-describedby={errors.location ? 'location-error' : undefined} value={f.location} onChange={set('location')} placeholder="e.g. Thika, Nakuru, Mombasa…" />{err('location')}</div>
            <div className="field"><label htmlFor="q-app">Application</label>
              <select id="q-app" value={f.application} onChange={set('application')}>
                <option>Roofing</option><option>Walls &amp; partitions</option><option>Industrial pipework</option><option>Cold room</option><option>Furnace / high temperature</option><option>Acoustic treatment</option><option>Other</option>
              </select></div>
          </div>

          <fieldset style={{ border: '1px solid var(--line)', borderRadius: 10, padding: 16 }}>
            <legend style={{ fontWeight: 700 }}>Items required *</legend>
            {errors.lines && <p role="alert" style={{ color: '#a11' }}>{errors.lines}</p>}
            {lines.map((l, i) => (
              <div key={i} className="formgrid" style={{ gridTemplateColumns: '1fr 110px auto', alignItems: 'end', marginBottom: 10 }}>
                <div className="field"><label htmlFor={`line-${i}`}>Product / material {i + 1} *</label>
                  <input id={`line-${i}`} list="product-names" value={l.product} onChange={e => { setLines(lines.map((x, j) => j === i ? { ...x, product: e.target.value } : x)); setErrors(prev => ({ ...prev, lines: '', [`line-${i}`]: '' })) }} placeholder="e.g. Rockwool blanket 100mm" />{err(`line-${i}`)}</div>
                <div className="field"><label htmlFor={`qty-${i}`}>Qty *</label>
                  <input id={`qty-${i}`} type="number" min="1" step="1" aria-invalid={!!errors[`qty-${i}`]} aria-describedby={errors[`qty-${i}`] ? `qty-${i}-error` : undefined} value={l.qty} onChange={e => { setLines(lines.map((x, j) => j === i ? { ...x, qty: e.target.value } : x)); setErrors(prev => ({ ...prev, [`qty-${i}`]: '' })) }} />{err(`qty-${i}`)}</div>
                <button type="button" className="btn ghost" aria-label={`Remove item ${i + 1}`} onClick={() => setLines(lines.filter((_, j) => j !== i))}>Remove</button>
              </div>
            ))}
            <datalist id="product-names">
              {PRODUCTS.map(p => <option key={p.slug} value={p.name} />)}
              {CATEGORIES.map(c => <option key={c.slug} value={c.name} />)}
            </datalist>
            <button type="button" className="btn ghost" onClick={() => setLines([...lines, { product: '', qty: '1' }])}>+ Add another item</button>
          </fieldset>

          <div className="formgrid c2">
            <div className="field"><label htmlFor="q-dead">When do you need it?</label>
              <select id="q-dead" value={f.deadline} onChange={set('deadline')}><option>Flexible</option><option>This week</option><option>Within 2–4 weeks</option><option>Specific site date (add in notes)</option></select></div>
          </div>
          <div className="field"><label htmlFor="q-notes">Notes</label><textarea id="q-notes" rows={4} value={f.notes} onChange={set('notes')} placeholder="Sizes, thicknesses, roof type, pipe diameter, temperatures…" /></div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn" type="submit">Prepare my quotation request</button>
            <a className="btn whatsapp" href={whatsappLink(waText())} target="_blank" rel="noreferrer">Send directly on WhatsApp</a>
          </div>
        </form>
      )}
    </div></section>
  )
}
