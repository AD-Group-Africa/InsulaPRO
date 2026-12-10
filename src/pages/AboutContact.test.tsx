import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Contact } from './AboutContact'

describe('Contact form', () => {
  it('validates required fields', async () => {
    const user = userEvent.setup()
    render(<Contact />)
    await user.click(screen.getByRole('button', { name: /Send message/i }))
    expect(screen.getByText(/Please enter your name/i)).toBeTruthy()
    expect(screen.getByText(/Please enter a phone/i)).toBeTruthy()
    expect(screen.getByText(/Please write a message/i)).toBeTruthy()
    expect(screen.getByLabelText(/Your name/i)).toHaveFocus()
  })

  it('rejects invalid submissions and keeps the text', async () => {
    const user = userEvent.setup()
    render(<Contact />)
    await user.type(screen.getByLabelText(/Your name/i), 'Amina Tester')
    await user.type(screen.getByLabelText(/Phone \/ WhatsApp/i), 'abc')
    await user.type(screen.getByLabelText(/Message/i), 'Hello there')
    await user.click(screen.getByRole('button', { name: /Send message/i }))
    expect(screen.getByText(/Please enter a valid phone number/i)).toBeTruthy()
    expect(screen.queryByText(/message prepared/i)).toBeNull()
    expect(screen.getByLabelText(/Message/i)).toHaveValue('Hello there')
  })

  it('produces the correct enquiry output for a valid request', async () => {
    const user = userEvent.setup()
    render(<Contact />)
    await user.type(screen.getByLabelText(/Your name/i), 'Amina Tester')
    await user.type(screen.getByLabelText(/Phone \/ WhatsApp/i), '0712345678')
    await user.type(screen.getByLabelText(/Message/i), 'I need rockwool for a roof.')
    await user.click(screen.getByRole('button', { name: /Send message/i }))
    expect(screen.getByText(/Thank you — message prepared/i)).toBeTruthy()
    const link = screen.getByRole('link', { name: /Send via WhatsApp/i })
    const href = decodeURIComponent(link.getAttribute('href') ?? '')
    expect(href).toContain('wa.me/254700000000?text=')
    expect(href).toContain('I am Amina Tester (0712345678)')
    expect(href).toContain('I need rockwool for a roof.')
  })
})
