import '@testing-library/jest-dom'

// Stub IntersectionObserver for jsdom
globalThis.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}
