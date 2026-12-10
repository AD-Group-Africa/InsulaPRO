import { useState } from 'react'
import { Link } from '../components/router'
import { ProductCard, SampleNote } from '../components/ui'
import { PRODUCTS, categoryBySlug, fmtKES, productBySlug, whatsappLink } from '../data/catalogue'

export default function ProductDetail({ slug }: { slug: string }) {
  const p = productBySlug(slug)
  const [qty, setQty] = useState('1')
  const [qtyErr, setQtyErr] = useState('')
  if (!p) return <section className="section"><div className="wrap"><h1>Product not found</h1><p>This sample listing does not exist. Browse the catalogue instead.</p><Link className="btn" to="/products">Browse products</Link></div></section>
  const c = categoryBySlug(p.category)
  const related = PRODUCTS.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 3)
  const qtyNum = Number(qty)
  const qtyOk = Number.isFinite(qtyNum) && qtyNum >= 1
  const waQty = qtyOk ? String(qtyNum) : '—'
  const wa = whatsappLink(`Hello INSULAPRO, I would like to enquire about “${p.name}” (sample listing). Quantity: ${waQty} ${p.unit}(s). Please confirm specification, price and availability.`)
  return (
    <>
      <section className="section"><div className="wrap">
        <p className="crumb"><Link to="/">Home</Link> / <Link to="/products">Products</Link>{c && <> / <Link to={`/categories/${c.slug}`}>{c.name}</Link></>} / {p.name}</p>
        <div className="detail">
          <img className="main" src={p.image} alt={p.name} />
          <div>
            <p className="eyebrow">{c?.name}</p>
            <h1 style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)' }}>{p.name}</h1>
            <p>{p.description}</p>
            <p className="price" style={{ fontSize: '1.4rem' }}>
              {p.samplePriceKES ? <>{fmtKES(p.samplePriceKES)} <span style={{ fontSize: '.9rem', fontWeight: 500 }}>/ {p.unit}</span></> : 'Price on application'}
              <small>{p.priceNote}. Final price is confirmed in your quotation.</small>
            </p>
            <div className="tagrow">{p.uses.map(u => <span className="tag" key={u}>{u}</span>)}</div>
            <div className="field" style={{ maxWidth: 220, margin: '14px 0' }}>
              <label htmlFor="qty">Quantity ({p.unit}s)</label>
              <input id="qty" type="number" min="1" step="1" aria-invalid={!!qtyErr} aria-describedby={qtyErr ? 'qty-error' : undefined} value={qty} onChange={e => { setQty(e.target.value); setQtyErr('') }} onBlur={() => { if (!qtyOk) setQtyErr('Quantity must be 1 or more.') }} />
              {qtyErr && <p id="qty-error" role="alert" style={{ color: '#a11', margin: '.3rem 0 0', fontSize: '.88rem' }}>{qtyErr}</p>}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a className="btn whatsapp" href={wa} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
              <Link className="btn" to="/quote">Request a quotation</Link>
            </div>
            <SampleNote />
          </div>
        </div>
        <div className="specs"><table>
          <tbody>
            <tr><th scope="row">Category</th><td>{c?.name}</td></tr>
            <tr><th scope="row">Thickness</th><td>{p.thickness} (sample)</td></tr>
            <tr><th scope="row">Density</th><td>{p.density}</td></tr>
            <tr><th scope="row">Size / coverage</th><td>{p.size}</td></tr>
            <tr><th scope="row">Finish / facing</th><td>{p.finish}</td></tr>
            <tr><th scope="row">Sold as</th><td>Per {p.unit}</td></tr>
            <tr><th scope="row">Temperature note</th><td>{p.tempNote}</td></tr>
            <tr><th scope="row">Availability</th><td>To be confirmed — sample listing only</td></tr>
          </tbody>
        </table></div>
        <p style={{ maxWidth: '70ch' }}>{p.tempNote} Always confirm service temperature, fire performance and safety data with the supplier before specifying.</p>
      </div></section>
      {related.length > 0 && (
        <section className="section alt"><div className="wrap">
          <h2>Related products</h2>
          <div className="grid c3" style={{ marginTop: 16 }}>{related.map(r => <ProductCard key={r.slug} p={r} />)}</div>
        </div></section>
      )}
    </>
  )
}
