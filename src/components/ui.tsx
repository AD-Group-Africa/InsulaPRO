import { Link } from './router'
import { fmtKES, whatsappLink, type Product, type Category } from '../data/catalogue'

export function ProductCard({ p }: { p: Product }) {
  const wa = whatsappLink(`Hello INSULAPRO, I would like to enquire about: ${p.name} (sample listing). Please confirm price and availability.`)
  return (
    <article className="card">
      <Link to={`/products/${p.slug}`} aria-label={`View ${p.name}`}><img className="thumb" src={p.image} alt={p.name} loading="lazy" /></Link>
      <div className="body">
        <span className="cat">{p.category.replace(/-/g, ' ')}</span>
        <h3><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
        <div className="meta">{p.thickness} · {p.density} · {p.size}</div>
        <div className="tagrow">{p.uses.slice(0, 2).map(u => <span className="tag" key={u}>{u}</span>)}</div>
        <div className="price">
          {p.samplePriceKES ? <>{fmtKES(p.samplePriceKES)} <span style={{ fontWeight: 500, fontSize: '.85rem' }}>/ {p.unit}</span></> : 'Price on application'}
          <small>{p.priceNote}</small>
        </div>
        <div className="actions">
          <Link className="btn ghost" to={`/products/${p.slug}`}>View details</Link>
          <a className="btn whatsapp" href={wa} target="_blank" rel="noreferrer">WhatsApp enquiry</a>
        </div>
      </div>
    </article>
  )
}

export function CategoryCard({ c, count }: { c: Category; count: number }) {
  return (
    <Link className="catcard" to={`/categories/${c.slug}`}>
      <img src={c.image} alt="" loading="lazy" />
      <span className="ov"><h3>{c.name}</h3><p>{count} sample listings · View category</p></span>
    </Link>
  )
}

export function SampleNote() {
  return <p className="sample-note" role="note"><strong>Sample catalogue:</strong> prices, specifications and availability shown here are illustrative only and must be confirmed before ordering. This is a prototype — the client’s confirmed inventory is not yet loaded.</p>
}

export function CtaBand() {
  const wa = whatsappLink('Hello INSULAPRO, I would like to enquire about insulation materials. Please help me choose.')
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div style={{ background: 'var(--deep)', borderRadius: 18, padding: '36px', display: 'grid', gap: 16 }}>
          <h2 style={{ color: '#fff', margin: 0 }}>Not sure which material fits your job?</h2>
          <p style={{ color: '#cfe3d8', margin: 0, maxWidth: '60ch' }}>Send us your application — roof, pipework, cold room or furnace — and we will suggest suitable options from the catalogue. Final specification and price are confirmed in your quotation.</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a className="btn whatsapp" href={wa} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
            <Link className="btn amber" to="/quote">Request a quotation</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
