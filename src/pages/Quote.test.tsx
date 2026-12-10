import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Quote from './Quote'

async function fillValid(user: ReturnType<typeof userEvent.setup>, overrides: { qty?: string; product?: string; phone?: string } = {}) {
  await user.type(screen.getByLabelText(/Your name/i), 'Amina Tester')
  await user.type(screen.getByLabelText(/Phone \/ WhatsApp/i), overrides.phone ?? '0712345678')
  await user.type(screen.getByLabelText(/Delivery town/i), 'Thika')
  await user.type(screen.getByLabelText(/Product \/ material 1/i), overrides.product ?? 'Rockwool Blanket 100mm')
  const qty = screen.getByLabelText(/^Qty/i)
  await user.clear(qty)
  await user.type(qty, overrides.qty ?? '2')
}

describe('Quote form', () => {
  it('rejects an empty submission', async () => {
    const user = userEvent.setup()
    render(<Quote />)
    await user.click(screen.getByRole('button', { name: /Prepare my quotation/i }))
    expect(screen.getByText(/Please enter your name/i)).toBeTruthy()
    expect(screen.getByText(/Please enter a phone/i)).toBeTruthy()
    expect(screen.getByText(/Please enter the delivery town/i)).toBeTruthy()
    expect(screen.queryByText(/Request prepared/i)).toBeNull()
    expect(screen.getByLabelText(/Your name/i)).toHaveFocus()
  })

  it('rejects invalid phone numbers', async () => {
    const user = userEvent.setup()
    render(<Quote />)
    await fillValid(user, { phone: 'abc' })
    await user.click(screen.getByRole('button', { name: /Prepare my quotation/i }))
    expect(screen.getByText(/Please enter a valid phone number/i)).toBeTruthy()
    expect(screen.queryByText(/Request prepared/i)).toBeNull()
  })

  it('rejects missing product names', async () => {
    const user = userEvent.setup()
    render(<Quote />)
    await user.type(screen.getByLabelText(/Your name/i), 'Amina Tester')
    await user.type(screen.getByLabelText(/Phone \/ WhatsApp/i), '0712345678')
    await user.type(screen.getByLabelText(/Delivery town/i), 'Thika')
    await user.click(screen.getByRole('button', { name: /Prepare my quotation/i }))
    expect(screen.getByText(/Please add at least one product or material/i)).toBeTruthy()
    expect(screen.queryByText(/Request prepared/i)).toBeNull()
  })

  it.each([
    ['zero', '0'],
    ['negative', '-1'],
  ])('rejects %s quantity', async (_label, qty) => {
    const user = userEvent.setup()
    render(<Quote />)
    await fillValid(user, { qty })
    await user.click(screen.getByRole('button', { name: /Prepare my quotation/i }))
    expect(screen.getByText(/Quantity must be 1 or more/i)).toBeTruthy()
    expect(screen.queryByText(/Request prepared/i)).toBeNull()
  })

  it('retains user input after validation failures', async () => {
    const user = userEvent.setup()
    render(<Quote />)
    await fillValid(user, { qty: '0' })
    await user.click(screen.getByRole('button', { name: /Prepare my quotation/i }))
    expect(screen.getByText(/Quantity must be 1 or more/i)).toBeTruthy()
    expect(screen.getByLabelText(/Your name/i)).toHaveValue('Amina Tester')
    expect(screen.getByLabelText(/Phone \/ WhatsApp/i)).toHaveValue('0712345678')
    expect(screen.getByLabelText(/Delivery town/i)).toHaveValue('Thika')
    expect(screen.getByLabelText(/Product \/ material 1/i)).toHaveValue('Rockwool Blanket 100mm')
    expect(screen.getByLabelText(/^Qty/i)).toHaveValue(0)
  })

  it('creates a correctly formatted WhatsApp message for valid submissions', async () => {
    const user = userEvent.setup()
    render(<Quote />)
    await fillValid(user)
    await user.click(screen.getByRole('button', { name: /Prepare my quotation/i }))
    expect(screen.getByRole('heading', { name: /Request prepared/i })).toBeTruthy()
    const link = screen.getByRole('link', { name: /Send request on WhatsApp/i })
    const href = decodeURIComponent(link.getAttribute('href') ?? '')
    expect(href).toContain('wa.me/254700000000?text=')
    expect(href).toContain('Hello INSULAPRO, quotation request:')
    expect(href).toContain('Name: Amina Tester')
    expect(href).toContain('Phone: 0712345678')
    expect(href).toContain('Delivery town: Thika')
    expect(href).toContain('1. Rockwool Blanket 100mm x 2')
  })
})
