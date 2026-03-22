import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Skills from '../sections/Skills'

describe('Skills', () => {
  it('renders skills section', () => {
    render(<Skills />)
    expect(screen.getByRole('region', { name: /skills/i })).toBeInTheDocument()
  })

  it('renders skill categories', () => {
    const { container } = render(<Skills />)
    expect(container.querySelectorAll('.skills__category').length).toBeGreaterThan(0)
  })
})
