import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Timeline from '../sections/Timeline'

describe('Timeline', () => {
  it('renders timeline section', () => {
    render(<Timeline />)
    expect(screen.getByRole('region', { name: /experience/i })).toBeInTheDocument()
  })

  it('renders at least one role card', () => {
    const { container } = render(<Timeline />)
    expect(container.querySelectorAll('.timeline__card').length).toBeGreaterThan(0)
  })
})
