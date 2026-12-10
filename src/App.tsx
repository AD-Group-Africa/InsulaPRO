import { Layout } from './components/Layout'
import { useRoute } from './components/router'
import Home from './pages/Home'
import { Applications, CategoryPage, Catalogue } from './pages/Catalogue'
import ProductDetail from './pages/ProductDetail'
import { About, Contact } from './pages/AboutContact'
import Quote from './pages/Quote'
import { Link } from './components/router'

export default function App() {
  const path = useRoute()
  let page: React.ReactNode
  const cat = path.match(/^\/categories\/(.+)$/)
  const prod = path.match(/^\/products\/(.+)$/)
  if (path === '/' || path === '') page = <Home />
  else if (path === '/products') page = <Catalogue />
  else if (cat) page = <CategoryPage slug={cat[1]} />
  else if (prod) page = <ProductDetail slug={prod[1]} />
  else if (path === '/about') page = <About />
  else if (path === '/applications') page = <Applications />
  else if (path === '/contact') page = <Contact />
  else if (path === '/quote') page = <Quote />
  else page = (
    <section className="section"><div className="wrap">
      <h1>Page not found</h1>
      <p>The page you asked for is not in this prototype.</p>
      <Link className="btn" to="/">Back to home</Link>
    </div></section>
  )
  return <Layout path={path}>{page}</Layout>
}
