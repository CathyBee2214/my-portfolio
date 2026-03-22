import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../sections/Hero'

describe('Hero', () => {
  it('renders the hero section', () => {
    render(<Hero />)
    expect(screen.getByRole('region', { name: /hero/i })).toBeInTheDocument()
  })

  it('renders the marquee ticker', () => {
    const { container } = render(<Hero />)
    expect(container.querySelector('.hero__ticker')).toBeInTheDocument()
  })

  it('renders a CTA link', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /see my work/i })).toBeInTheDocument()
  })
})
