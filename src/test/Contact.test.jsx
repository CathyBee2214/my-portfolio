import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Contact from '../sections/Contact'

describe('Contact', () => {
  it('renders contact section', () => {
    render(<Contact />)
    expect(screen.getByRole('region', { name: /contact/i })).toBeInTheDocument()
  })

  it('has a tel: link', () => {
    const { container } = render(<Contact />)
    expect(container.querySelector('a[href^="tel:"]')).toBeInTheDocument()
  })

  it('has a mailto: link', () => {
    const { container } = render(<Contact />)
    expect(container.querySelector('a[href^="mailto:"]')).toBeInTheDocument()
  })

  it('has a resume download link', () => {
    const { container } = render(<Contact />)
    expect(container.querySelector('a[download]')).toBeInTheDocument()
  })
})
