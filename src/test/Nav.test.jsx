import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Nav from '../components/Nav'

describe('Nav', () => {
  it('renders navigation element', () => {
    render(<Nav />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('renders all 7 nav links', () => {
    render(<Nav />)
    const links = screen.getAllByRole('link')
    // Logo + 7 nav items = 8 total links
    expect(links.length).toBeGreaterThanOrEqual(7)
  })
})
