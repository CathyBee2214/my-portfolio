import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Cursor from '../components/Cursor'

describe('Cursor', () => {
  it('renders without crashing', () => {
    const { container } = render(<Cursor />)
    expect(container.querySelector('.cursor')).toBeInTheDocument()
  })
})
