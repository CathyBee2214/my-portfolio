import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Ideas from '../sections/Ideas'

describe('Ideas', () => {
  it('renders ideas section', () => {
    render(<Ideas />)
    expect(screen.getByRole('region', { name: /ideas/i })).toBeInTheDocument()
  })

  it('renders 3 idea entries', () => {
    const { container } = render(<Ideas />)
    expect(container.querySelectorAll('.idea').length).toBe(3)
  })
})
