import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Catalogue, CategoryPage } from './Catalogue'
import { CATEGORIES, PRODUCTS, productsIn } from '../data/catalogue'

const cardLinks = () =>
  screen.getAllByRole('link', { name: /^View details$/i })

// Product names appear as headings inside cards. Count distinct ones.
const visibleProductNames = () => {
  const headings = screen.queryAllByRole('heading', { level: 3 })
  return headings
    .map(h => h.textContent?.trim() ?? '')
    .filter(name => PRODUCTS.some(p => p.name === name))
}

describe('Catalogue', () => {
  it('loads all products', () => {
    render(<Catalogue />)
    expect(screen.getByText(/Showing/)).toHaveTextContent(String(PRODUCTS.length))
    expect(visibleProductNames()).toHaveLength(PRODUCTS.length)
  })

  it('filters by category', async () => {
    const user = userEvent.setup()
    render(<Catalogue />)
    const cat = productsIn('ceramic-fibre')[0]
    const other = PRODUCTS.find(p => p.category !== 'ceramic-fibre')!
    await user.selectOptions(screen.getByLabelText(/^Category$/i), 'ceramic-fibre')
    expect(screen.getByText(/Showing/)).toHaveTextContent(String(productsIn('ceramic-fibre').length))
    expect(screen.getByRole('heading', { name: cat.name })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: other.name })).toBeNull()
  })

  it('searches products', async () => {
    const user = userEvent.setup()
    render(<Catalogue />)
    await user.type(screen.getByLabelText(/Search products/i), 'ceramic fibre board')
    expect(visibleProductNames()).toEqual(['Ceramic Fibre Board'])
  })

  it('search and category work together', async () => {
    const user = userEvent.setup()
    render(<Catalogue />)
    await user.selectOptions(screen.getByLabelText(/^Category$/i), 'ceramic-fibre')
    await user.type(screen.getByLabelText(/Search products/i), 'board')
    expect(visibleProductNames()).toEqual(['Ceramic Fibre Board'])
    expect(document.body.textContent).toContain('Showing 1 of 22')
  })

  it('sorting preserves active filters', async () => {
    const user = userEvent.setup()
    render(<Catalogue />)
    await user.selectOptions(screen.getByLabelText(/^Category$/i), 'ceramic-fibre')
    await user.type(screen.getByLabelText(/Search products/i), 'board')
    await user.selectOptions(screen.getByLabelText(/Sort by/i), 'price-asc')
    expect(screen.getByLabelText(/Search products/i)).toHaveValue('board')
    expect(screen.getByLabelText(/^Category$/i)).toHaveValue('ceramic-fibre')
    expect(visibleProductNames()).toEqual(['Ceramic Fibre Board'])
  })

  it('handles empty results gracefully', async () => {
    const user = userEvent.setup()
    render(<Catalogue />)
    await user.type(screen.getByLabelText(/Search products/i), 'zzzz-no-such-product')
    expect(visibleProductNames()).toHaveLength(0)
    expect(screen.getByText(/No listings match/)).toBeTruthy()
    expect(document.body.textContent).toContain('Showing 0 of')
  })

  it('shows a clear action that clears search and category', async () => {
    const user = userEvent.setup()
    render(<Catalogue />)
    await user.type(screen.getByLabelText(/Search products/i), 'zzzz-nope')
    await user.click(screen.getByRole('button', { name: /search and category/i }))
    expect(screen.getByLabelText(/Search products/i)).toHaveValue('')
    expect(visibleProductNames()).toHaveLength(PRODUCTS.length)
  })
})

describe('CategoryPage', () => {
  it('loads the products in its category', () => {
    render(<CategoryPage slug="fiberglass" />)
    expect(screen.getByRole('heading', { level: 1, name: /Fibreglass/i })).toBeTruthy()
    expect(visibleProductNames()).toHaveLength(productsIn('fiberglass').length)
  })

  it('handles an invalid category', () => {
    render(<CategoryPage slug="no-such-category" />)
    expect(screen.getByRole('heading', { name: /Category not found/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Browse all products/i })).toBeTruthy()
  })

  it('every real category page loads products', () => {
    for (const c of CATEGORIES) {
      const { unmount } = render(<CategoryPage slug={c.slug} />)
      expect(document.body.textContent).toContain(`Showing ${productsIn(c.slug).length} of ${productsIn(c.slug).length}`)
      unmount()
    }
  })
})
