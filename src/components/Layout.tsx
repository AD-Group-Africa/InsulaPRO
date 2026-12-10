import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from './router'
import { CATEGORIES, SITE, whatsappLink } from '../data/catalogue'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/applications', label: 'Applications' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const mobileRef = useRef<HTMLElement>(null)
  const isActive = (to: string) => path === to || (to !== '/' && path.startsWith(to))
  // On a new page, close the mobile menu and give keyboard focus a clean start.
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); burgerRef.current?.focus(); return }
      if (e.key !== 'Tab' || !mobileRef.current) return
      const items = Array.from(mobileRef.current.querySelectorAll<HTMLElement>('a[href], button'))
      if (!items.length) return
      const first = items[0]; const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  const skipToMain = () => { document.getElementById('main')?.focus() }
  return (
    <>
      <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); skipToMain() }}>Skip to content</a>
      <div className="announce">Prototype catalogue — <strong>sample prices only, confirm before ordering</strong> · Nairobi delivery enquiries welcome</div>
      <header className="site">
        <div className="wrap">
          <div className="navrow">
            <Link className="brand" to="/">
              <span className="mark" aria-hidden="true">IN</span>
              <span>INSULAPRO<small>Insulation materials · Kenya</small></span>
            </Link>
            <nav className="main" aria-label="Main">
              {NAV.map(n => <Link key={n.to} to={n.to} className={isActive(n.to) ? 'active' : undefined}>{n.label}</Link>)}
            </nav>
            <div className="navcta">
              <Link className="btn amber" to="/quote">Request a quotation</Link>
              <button ref={burgerRef} className="burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(v => !v)}>Menu</button>
            </div>
          </div>
          {open && (
            <nav ref={mobileRef} className="mobilemenu" id="mobile-menu" aria-label="Mobile">
              {NAV.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}
              <Link to="/quote">Request a quotation</Link>
              <a href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>
            </nav>
          )}
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site">
        <div className="wrap">
          <div className="footgrid">
            <div>
              <h3>INSULAPRO</h3>
              <p>Insulation materials catalogue prototype for the Kenyan market. Product data, prices and contact details shown are samples to be replaced with the client’s confirmed information.</p>
              <p><a href={whatsappLink('Hello INSULAPRO, I would like to enquire about insulation materials.')} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
            </div>
            <div>
              <h3>Catalogue</h3>
              <div className="footlinks">
                <Link to="/products">All products</Link>
                {CATEGORIES.map(c => <Link key={c.slug} to={`/categories/${c.slug}`}>{c.name}</Link>)}
              </div>
            </div>
            <div>
              <h3>Company</h3>
              <div className="footlinks">
                <Link to="/about">About the supplier</Link>
                <Link to="/applications">Applications &amp; industries</Link>
                <Link to="/quote">Request a quotation</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>
            <div>
              <h3>Contact (placeholder)</h3>
              <div className="footlinks">
                <span>{SITE.location}</span>
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <span>{SITE.hours}</span>
              </div>
            </div>
          </div>
          <p className="copyright">© {new Date().getFullYear()} INSULAPRO prototype. Sample content only — not a trading offer. Prices and specifications must be confirmed with the supplier.</p>
        </div>
      </footer>
      <a className="wa-float" href={whatsappLink('Hello INSULAPRO, I would like to enquire about insulation materials.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp us</a>
    </>
  )
}
