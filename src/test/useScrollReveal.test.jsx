import { renderHook } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import useScrollReveal from '../hooks/useScrollReveal'

describe('useScrollReveal', () => {
  it('returns a ref object', () => {
    const { result } = renderHook(() => useScrollReveal())
    expect(result.current).toBeDefined()
    expect(result.current).toHaveProperty('current')
  })
})
