import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Philosophy from '../sections/Philosophy'

describe('Philosophy', () => {
  it('renders philosophy section', () => {
    render(<Philosophy />)
    expect(screen.getByRole('region', { name: /philosophy/i })).toBeInTheDocument()
  })
})
