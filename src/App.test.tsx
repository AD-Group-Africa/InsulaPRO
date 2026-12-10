import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

function go(hash: string) {
  window.location.hash = hash
}

describe('Navigation', () => {
  it('loads the home page', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Insulation materials for roofs/i)
  })

  it('navigates to the catalogue from the header', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('link', { name: 'Products' })[0])
    expect(window.location.hash).toBe('#/products')
    expect(screen.getByRole('heading', { level: 1, name: /Product catalogue/i })).toBeTruthy()
  })

  it('navigates to a product detail page from a card', async () => {
    const user = userEvent.setup()
    window.location.hash = '#/products'
    render(<App />)
    const details = screen.getAllByRole('link', { name: /^View details$/i })
    await user.click(details[0])
    expect(window.location.hash).toMatch(/^#\/products\//)
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
  })

  it('shows a not-found message for unknown routes', () => {
    go('#/no-such-page')
    render(<App />)
    expect(screen.getByRole('heading', { name: /Page not found/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Back to home/i })).toBeTruthy()
  })

  it('shows a not-found message for unknown products', () => {
    go('#/products/no-such-product')
    render(<App />)
    expect(screen.getByRole('heading', { name: /Product not found/i })).toBeTruthy()
  })

  it('shows a not-found message for unknown categories', () => {
    go('#/categories/no-such-category')
    render(<App />)
    expect(screen.getByRole('heading', { name: /Category not found/i })).toBeTruthy()
  })
})

describe('Mobile menu', () => {
  it('opens, closes with Escape, and returns focus to the button', async () => {
    const user = userEvent.setup()
    render(<App />)
    const burger = screen.getByRole('button', { name: /Menu/i })
    expect(screen.queryByRole('navigation', { name: /Mobile/i })).toBeNull()
    await user.click(burger)
    expect(burger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: /Mobile/i })).toBeTruthy()
    await user.keyboard('{Escape}')
    expect(burger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: /Mobile/i })).toBeNull()
    expect(burger).toHaveFocus()
  })

  it('closes when a mobile link is followed', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Menu/i }))
    const mobile = screen.getByRole('navigation', { name: /Mobile/i })
    const contact = [...mobile.querySelectorAll('a')].find(a => a.textContent?.trim() === 'Contact')!
    await user.click(contact)
    await waitFor(() => expect(screen.queryByRole('navigation', { name: /Mobile/i })).toBeNull())
    expect(screen.getByRole('heading', { level: 1, name: /Contact us/i })).toBeTruthy()
  })
})

describe('Catalogue data integrity', () => {
  it('has no duplicate product slugs', async () => {
    const { PRODUCTS } = await import('./data/catalogue')
    const slugs = PRODUCTS.map(p => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('every product belongs to a known category', async () => {
    const { PRODUCTS, CATEGORIES } = await import('./data/catalogue')
    const valid = new Set(CATEGORIES.map(c => c.slug))
    for (const p of PRODUCTS) expect(valid.has(p.category)).toBe(true)
  })

  it('every product has a sample price note', async () => {
    const { PRODUCTS } = await import('./data/catalogue')
    for (const p of PRODUCTS) expect(p.priceNote.trim().length).toBeGreaterThan(0)
  })
})
