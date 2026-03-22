import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CaseStudies from '../sections/CaseStudies'

describe('CaseStudies', () => {
  it('renders case studies section', () => {
    render(<CaseStudies />)
    expect(screen.getByRole('region', { name: /case studies/i })).toBeInTheDocument()
  })

  it('renders at least one case study card', () => {
    const { container } = render(<CaseStudies />)
    expect(container.querySelectorAll('.case-study__card').length).toBeGreaterThan(0)
  })
})
