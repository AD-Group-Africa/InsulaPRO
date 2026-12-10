import { useMemo, useState } from 'react'
import { Link, navigate } from '../components/router'
import { ProductCard, SampleNote } from '../components/ui'
import { APPLICATIONS, CATEGORIES, PRODUCTS, categoryBySlug, productsIn, type Product } from '../data/catalogue'

type Sort = 'featured' | 'az' | 'price-asc' | 'price-desc'

function Toolbar({ q, setQ, cat, setCat, sort, setSort, base, total }: { q: string; setQ: (v: string) => void; cat: string; setCat: (v: string) => void; sort: Sort; setSort: (v: Sort) => void; base: Product[]; total?: number }) {
  return (
    <div className="toolbar" role="search">
      <div className="field"><label htmlFor="q">Search products</label><input id="q" type="search" placeholder="Try “rockwool”, “foil”, “pipe”…" value={q} onChange={e => setQ(e.target.value)} /></div>
      <div className="field"><label htmlFor="cat">Category</label>
        <select id="cat" value={cat} onChange={e => setCat(e.target.value)}>
          <option value="all">All categories</option>
          {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select></div>
      <div className="field"><label htmlFor="sort">Sort by</label>
        <select id="sort" value={sort} onChange={e => setSort(e.target.value as Sort)}>
          <option value="featured">Featured first</option><option value="az">Name A–Z</option>
          <option value="price-asc">Sample price: low to high</option><option value="price-desc">Sample price: high to low</option>
        </select></div>
      <p style={{ margin: 0 }} aria-live="polite">Showing <strong>{base.length}</strong> of {total ?? PRODUCTS.length} sample listings</p>
    </div>
  )
}

function applyFilters(list: Product[], q: string, cat: string, sort: Sort) {
  const needle = q.trim().toLowerCase()
  let out = list.filter(p => (cat === 'all' || p.category === cat) &&
    (!needle || [p.name, p.thickness, p.density, p.finish, ...p.uses].join(' ').toLowerCase().includes(needle)))
  out = [...out].sort((a, b) =>
    sort === 'az' ? a.name.localeCompare(b.name) :
    sort === 'price-asc' ? (a.samplePriceKES ?? 1e9) - (b.samplePriceKES ?? 1e9) :
    sort === 'price-desc' ? (b.samplePriceKES ?? -1) - (a.samplePriceKES ?? -1) :
    Number(b.featured ?? false) - Number(a.featured ?? false) || a.name.localeCompare(b.name))
  return out
}

export function Catalogue() {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('all'); const [sort, setSort] = useState<Sort>('featured')
  const results = useMemo(() => applyFilters(PRODUCTS, q, cat, sort), [q, cat, sort])
  return (
    <section className="section"><div className="wrap">
      <p className="crumb"><Link to="/">Home</Link> / Products</p>
      <h1>Product catalogue</h1>
      <p className="lead">Search by material or use, filter by category, and open a product for specifications. Tap WhatsApp on any listing to enquire — prices here are samples until confirmed.</p>
      <SampleNote />
      <div className="chips" aria-label="Category shortcuts">
        <button className={`chip${cat === 'all' ? ' on' : ''}`} onClick={() => setCat('all')}>All</button>
        {CATEGORIES.map(c => <button key={c.slug} className={`chip${cat === c.slug ? ' on' : ''}`} onClick={() => setCat(c.slug)}>{c.short}</button>)}
      </div>
      <Toolbar q={q} setQ={setQ} cat={cat} setCat={setCat} sort={sort} setSort={setSort} base={results} />
      {results.length === 0 ? (
        <div className="success" role="status"><strong>No listings match.</strong> {cat !== 'all' ? <>Filters active: “{q || '—'}” in {categoryBySlug(cat)?.name ?? cat}. </> : null}Clear the <button type="button" className="chip" onClick={() => { setQ(''); setCat('all') }}>search and category</button> or <Link to="/quote">send us your requirement</Link> and we will source it.</div>
      ) : (
        <div className="grid c3">{results.map(p => <ProductCard key={p.slug} p={p} />)}</div>
      )}
    </div></section>
  )
}

export function CategoryPage({ slug }: { slug: string }) {
  const c = categoryBySlug(slug)
  const [q, setQ] = useState(''); const [sort, setSort] = useState<Sort>('featured')
  const all = useMemo(() => applyFilters(productsIn(slug), q, 'all', sort), [slug, q, sort])
  if (!c) return <section className="section"><div className="wrap"><h1>Category not found</h1><p><Link className="btn" to="/products">Browse all products</Link></p></div></section>
  return (
    <>
      <section style={{ background: 'var(--deep)', color: '#dcefe6' }}><div className="wrap" style={{ padding: '44px 20px' }}>
        <p className="crumb" style={{ color: '#9fc0b0' }}><Link to="/" style={{ color: '#fff' }}>Home</Link> / <Link to="/products" style={{ color: '#fff' }}>Products</Link> / {c.name}</p>
        <h1 style={{ color: '#fff' }}>{c.name}</h1><p className="lead" style={{ color: '#cfe3d8' }}>{c.description}</p>
      </div></section>
      <section className="section"><div className="wrap">
        <SampleNote />
        <Toolbar q={q} setQ={setQ} cat={slug} setCat={v => navigate(v === 'all' ? '/products' : `/categories/${v}`)} sort={sort} setSort={setSort} base={all} total={productsIn(slug).length} />
        {all.length === 0 ? <div className="success" role="status">No listings match “{q}” in this category. <button type="button" className="chip" onClick={() => setQ('')}>Clear search</button> or <Link to="/quote">send us your requirement</Link>.</div> :
          <div className="grid c3">{all.map(p => <ProductCard key={p.slug} p={p} />)}</div>}
        <h2 style={{ marginTop: 40 }}>Other categories</h2>
        <div className="chips">{CATEGORIES.filter(x => x.slug !== slug).map(x => <Link key={x.slug} className="chip" to={`/categories/${x.slug}`}>{x.name}</Link>)}</div>
      </div></section>
    </>
  )
}

export function Applications() {
  return (
    <>
      <section className="section"><div className="wrap">
        <p className="crumb"><Link to="/">Home</Link> / Applications</p>
        <h1>Applications &amp; industries</h1>
        <p className="lead">Start from the job, not the product name. Each application below links to suitable material families in the catalogue.</p>
        <div className="grid c3" style={{ marginTop: 20 }}>
          {APPLICATIONS.map((a, i) => (
            <article className="card" key={a.title}>
              <img className="thumb" src={a.image} alt="" loading="lazy" />
              <div className="body"><h3>{a.title}</h3><p style={{ color: 'var(--muted)' }}>{a.text}</p>
                <div className="actions"><Link className="btn ghost" to={['/categories/roofing', '/categories/rockwool', '/categories/polyurethane', '/categories/fiberglass', '/categories/rockwool', '/categories/refractory'][i]}>View suitable products</Link></div>
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <section className="section alt"><div className="wrap">
        <h2>Industries served</h2>
        <div className="grid c3">
          {[['Construction & housing', 'Roofs, walls, ceilings and partitions for residential and commercial builds.'], ['Manufacturing & energy', 'Plant, boiler and duct insulation where heat must stay in — or out.'], ['Food & cold chain', 'Cold rooms, refrigerated pipework and insulated panels.'], ['Hospitality & offices', 'Acoustic comfort and lower cooling loads for occupied buildings.'], ['Agriculture', 'Greenhouses, packhouses and farm buildings under metal roofs.'], ['Oil, gas & heavy industry', 'High-temperature and refractory lining materials for process plant.']].map(([t, d]) => (
            <div className="card" key={t}><div className="body"><h3>{t}</h3><p style={{ color: 'var(--muted)' }}>{d}</p></div></div>
          ))}
        </div>
      </div></section>
    </>
  )
}
