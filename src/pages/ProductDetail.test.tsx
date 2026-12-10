import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProductDetail from './ProductDetail'
import { PRODUCTS } from '../data/catalogue'

describe('ProductDetail', () => {
  it('loads product details correctly', () => {
    const p = PRODUCTS[0]
    render(<ProductDetail slug={p.slug} />)
    expect(screen.getByRole('heading', { level: 1, name: p.name })).toBeTruthy()
    expect(screen.getAllByText(/Thickness/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Density/).length).toBeGreaterThan(0)
    const imgs = screen.getAllByRole('img', { name: p.name })
    expect(imgs.some(i => i.getAttribute('src') === p.image)).toBe(true)
  })

  it('shows not found for an unknown slug', () => {
    render(<ProductDetail slug="no-such-product" />)
    expect(screen.getByRole('heading', { name: /Product not found/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Browse products/i })).toBeTruthy()
  })

  it('related products are from the same category', () => {
    const p = PRODUCTS.find(x => PRODUCTS.some(y => y.category === x.category && y.slug !== x.slug))!
    render(<ProductDetail slug={p.slug} />)
    const expected = PRODUCTS.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 3)
    expect(screen.getByRole('heading', { name: /Related products/i })).toBeTruthy()
    for (const r of expected) {
      expect(screen.getByRole('heading', { name: r.name })).toBeTruthy()
    }
    expect(screen.getAllByRole('heading', { name: p.name })).toHaveLength(1)
  })

  it('shows the sample pricing disclaimer', () => {
    const p = PRODUCTS.find(x => x.samplePriceKES !== null)!
    render(<ProductDetail slug={p.slug} />)
    expect(screen.getAllByText(/Sample price only/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/Sample catalogue:/)).toBeTruthy()
  })

  it('shows price on application for unpriced products', () => {
    const p = PRODUCTS.find(x => x.samplePriceKES === null)
    if (!p) return
    render(<ProductDetail slug={p.slug} />)
    expect(screen.getAllByText(/Price on application/i).length).toBeGreaterThan(0)
  })

  it('warns when quantity is below 1', async () => {
    const user = userEvent.setup()
    const p = PRODUCTS[0]
    render(<ProductDetail slug={p.slug} />)
    const qty = screen.getByLabelText(/Quantity/i)
    await user.clear(qty)
    await user.type(qty, '0')
    await user.tab()
    expect(screen.getByRole('alert')).toHaveTextContent(/Quantity must be 1 or more/i)
  })
})
