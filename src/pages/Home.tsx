import { Link } from '../components/router'
import { CategoryCard, CtaBand, ProductCard, SampleNote } from '../components/ui'
import { APPLICATIONS, CATEGORIES, PRODUCTS, productsIn } from '../data/catalogue'

export default function Home() {
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 6)
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Thermal · Acoustic · Industrial insulation — Kenya</p>
            <h1>Insulation materials for roofs, pipes, cold rooms and furnaces.</h1>
            <p className="lead">Browse rockwool, fibreglass, ceramic fibre, foam and reflective foil products, then send one enquiry. We confirm the right specification and a real price in your quotation.</p>
            <div className="actions">
              <Link className="btn amber" to="/products">Browse the catalogue</Link>
              <Link className="btn" to="/quote" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,.5)' }}>Request a quotation</Link>
            </div>
            <div className="quickfacts">
              <div><b>9</b><span>product categories</span></div>
              <div><b>{PRODUCTS.length}</b><span>sample listings</span></div>
              <div><b>1</b><span>WhatsApp enquiry per product</span></div>
            </div>
          </div>
          <img src="/images/hero-warehouse.jpg" alt="Rolls and boards of insulation material stacked in a warehouse" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Start here</p>
          <h2>Featured categories</h2>
          <p className="lead">Nine material families covering building, industrial and high-temperature work. Open a category to see sample listings, sizes and uses.</p>
          <SampleNote />
          <div className="grid c3" style={{ marginTop: 18 }}>
            {CATEGORIES.map(c => <CategoryCard key={c.slug} c={c} count={productsIn(c.slug).length} />)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <p className="eyebrow">Popular enquiries</p>
          <h2>Popular products</h2>
          <p className="lead">The listings buyers ask about most. Every price here is a sample — your quotation confirms the current price.</p>
          <div className="grid c3" style={{ marginTop: 18 }}>
            {featured.map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
          <p style={{ marginTop: 20 }}><Link className="btn ghost" to="/products">See all sample listings</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Where it is used</p>
          <h2>Industry applications</h2>
          <div className="grid c3" style={{ marginTop: 18 }}>
            {APPLICATIONS.map(a => (
              <article className="card" key={a.title}>
                <img className="thumb" src={a.image} alt="" loading="lazy" />
                <div className="body"><h3>{a.title}</h3><p style={{ color: 'var(--muted)' }}>{a.text}</p>
                  <div className="actions"><Link className="btn ghost" to="/applications">See applications</Link></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="grid c2" style={{ alignItems: 'start' }}>
            <div>
              <p className="eyebrow">Why choose us</p>
              <h2>A supplier that helps you specify correctly</h2>
              <ul className="why">
                <li><strong>Right material first:</strong> tell us the job — roof, pipe, cold room, furnace — and we match thickness, density and facing to it.</li>
                <li><strong>Clear quotations:</strong> one priced list per enquiry, with quantities and units stated, before you commit.</li>
                <li><strong>Nationwide project support:</strong> Nairobi-based supply with delivery arranged for site and upcountry orders (to be confirmed).</li>
                <li><strong>No surprises:</strong> sample prices on this prototype are replaced by confirmed prices in every quotation.</li>
              </ul>
              <Link className="btn" to="/about">About the supplier</Link>
            </div>
            <img src="/images/wall-install.jpg" alt="Insulation boards being installed on a building wall" style={{ borderRadius: 16, aspectRatio: '4/3', objectFit: 'cover', width: '100%' }} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
