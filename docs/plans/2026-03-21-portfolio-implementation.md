# Portfolio Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a creative, interactive PM portfolio as a React + Vite single-page app with scroll-based storytelling, custom cursor, and inline interactive demos, deployed to Vercel.

**Architecture:** Single-page scroll with sticky smart nav and anchor links. Each section is an isolated React component under `src/sections/`. Global design tokens live in `src/index.css`. Animations use Intersection Observer (no animation libraries). Custom cursor is a global overlay component.

**Tech Stack:** React 18, Vite 5, Geist font (npm), CSS custom properties for tokens, Vitest + React Testing Library for smoke tests.

---

## Task 1: Scaffold the Project

**Files:**
- Create: `my-portfolio/` (Vite scaffold)
- Modify: `index.html`
- Modify: `vite.config.js`

**Step 1: Scaffold with Vite**

```bash
cd C:/Users/cathe
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
npm install
```

**Step 2: Install dependencies**

```bash
npm install geist
npm install -D vitest @vitest/ui jsdom @testing-library/react @testing-library/jest-dom
```

**Step 3: Configure Vitest in vite.config.js**

Replace `vite.config.js` with:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
  },
})
```

**Step 4: Create test setup file**

Create `src/test/setup.js`:

```js
import '@testing-library/jest-dom'
```

**Step 5: Update package.json scripts**

Add to `"scripts"` in `package.json`:
```json
"test": "vitest",
"test:ui": "vitest --ui"
```

**Step 6: Verify dev server starts**

```bash
npm run dev
```
Expected: Vite dev server running at `http://localhost:5173`

**Step 7: Commit**

```bash
git init
git add .
git commit -m "chore: scaffold React + Vite project with Vitest"
```

---

## Task 2: Design Tokens & Global CSS

**Files:**
- Modify: `src/index.css`
- Modify: `src/App.jsx`
- Delete: `src/App.css` (remove default Vite styles)

**Step 1: Replace `src/index.css` entirely**

```css
@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&display=swap');

:root {
  /* Colors */
  --color-bg: #F8FAF8;
  --color-text: #0D1A0C;
  --color-green: #33812F;
  --color-green-dark: #1E5C1B;
  --color-green-tint: #EAF2E9;
  --color-gold: #C9892A;

  /* Typography */
  --font-heading: 'Geist', sans-serif;
  --font-body: 'Geist', sans-serif;
  --font-accent: 'Lora', serif;

  /* Spacing */
  --section-padding: clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px);
  --max-width: 1200px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-med: 300ms ease;
  --transition-slow: 600ms ease;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  cursor: none;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a, button, [role="button"], [data-interactive] {
  cursor: none;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  line-height: 1.15;
  font-weight: 700;
}

img {
  max-width: 100%;
  display: block;
}

.section-container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
}

/* Scroll animation base state */
.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

**Step 2: Install Geist via npm and import it**

Geist is available via the `geist` npm package. Add to the top of `src/index.css`:

```css
@import 'geist/dist/GeistVF.woff2';
```

Actually, the cleanest approach is to use the Geist font via Vercel's CDN. Replace the font reference in `:root` and add to `index.html`:

In `index.html` `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;900&family=Lora:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
```

Note: Geist may not be on Google Fonts yet. If unavailable, use `DM Sans` as the heading font instead — same geometric clean aesthetic. Update `--font-heading` accordingly.

**Step 3: Strip App.jsx to a shell**

```jsx
import './index.css'

function App() {
  return (
    <div className="app">
      <p>Portfolio coming soon</p>
    </div>
  )
}

export default App
```

Delete `src/App.css`.

**Step 4: Verify dev server renders without errors**

```bash
npm run dev
```
Expected: Page loads, no console errors, background is `#F8FAF8`.

**Step 5: Commit**

```bash
git add .
git commit -m "chore: add design tokens and global CSS reset"
```

---

## Task 3: Custom Cursor Component

**Files:**
- Create: `src/components/Cursor.jsx`
- Create: `src/components/Cursor.css`
- Create: `src/test/Cursor.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

Create `src/test/Cursor.test.jsx`:

```jsx
import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Cursor from '../components/Cursor'

describe('Cursor', () => {
  it('renders without crashing', () => {
    const { container } = render(<Cursor />)
    expect(container.querySelector('.cursor')).toBeInTheDocument()
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- Cursor
```
Expected: FAIL — `Cursor` not found

**Step 3: Create `src/components/Cursor.css`**

```css
.cursor {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: normal;
}

.cursor__dot {
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: var(--color-green);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width var(--transition-fast), height var(--transition-fast), background-color var(--transition-fast);
}

.cursor__ring {
  position: absolute;
  width: 36px;
  height: 36px;
  border: 1.5px solid var(--color-green);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width var(--transition-med), height var(--transition-med), border-color var(--transition-med), opacity var(--transition-med);
  opacity: 0.6;
}

.cursor__label {
  position: absolute;
  transform: translate(12px, -50%);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-green-dark);
  opacity: 0;
  white-space: nowrap;
  transition: opacity var(--transition-fast);
}

/* States */
.cursor--interactive .cursor__dot {
  width: 6px;
  height: 6px;
  background-color: var(--color-gold);
}

.cursor--interactive .cursor__ring {
  width: 52px;
  height: 52px;
  border-color: var(--color-gold);
  opacity: 0.9;
}

.cursor--interactive .cursor__label {
  opacity: 1;
}

.cursor--demo .cursor__dot {
  width: 10px;
  height: 10px;
  background-color: var(--color-green-dark);
}

.cursor--demo .cursor__ring {
  width: 64px;
  height: 64px;
  border-color: var(--color-green-dark);
  opacity: 1;
}
```

**Step 4: Create `src/components/Cursor.jsx`**

```jsx
import { useEffect, useRef, useState } from 'react'
import './Cursor.css'

export default function Cursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [state, setState] = useState('default') // 'default' | 'interactive' | 'demo'
  const [label, setLabel] = useState('')

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      // Dot follows mouse exactly
      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`
        dotRef.current.style.top = `${mouseY}px`
      }
      // Ring lags slightly
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`
        ringRef.current.style.top = `${ringY}px`
      }
      cursor.style.transform = `translate(0, 0)` // keep in flow
      rafId = requestAnimationFrame(animate)
    }

    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor]')
      if (!target) {
        setState('default')
        setLabel('')
        return
      }
      const cursorType = target.getAttribute('data-cursor')
      const cursorLabel = target.getAttribute('data-cursor-label') || ''
      setState(cursorType)
      setLabel(cursorLabel)
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      className={`cursor cursor--${state}`}
      ref={cursorRef}
      aria-hidden="true"
    >
      <div className="cursor__dot" ref={dotRef} />
      <div className="cursor__ring" ref={ringRef} />
      {label && <span className="cursor__label" style={{ left: ringRef.current?.style.left, top: ringRef.current?.style.top }}>{label}</span>}
    </div>
  )
}
```

**Step 5: Add Cursor to App.jsx**

```jsx
import './index.css'
import Cursor from './components/Cursor'

function App() {
  return (
    <>
      <Cursor />
      <div className="app">
        <p>Portfolio coming soon</p>
      </div>
    </>
  )
}

export default App
```

**Step 6: Run test to verify it passes**

```bash
npm test -- Cursor
```
Expected: PASS

**Step 7: Verify cursor moves in browser**

```bash
npm run dev
```
Move mouse around — dot follows immediately, ring lags slightly. Cursor is hidden on `html`.

**Step 8: Commit**

```bash
git add .
git commit -m "feat: add custom cursor with default/interactive/demo states"
```

---

## Task 4: Smart Sticky Nav

**Files:**
- Create: `src/components/Nav.jsx`
- Create: `src/components/Nav.css`
- Create: `src/test/Nav.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

Create `src/test/Nav.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Nav from '../components/Nav'

const sections = ['about', 'timeline', 'case-studies', 'ideas', 'philosophy', 'skills', 'contact']

describe('Nav', () => {
  it('renders all nav links', () => {
    render(<Nav sections={sections} />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0)
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- Nav
```
Expected: FAIL

**Step 3: Create `src/components/Nav.css`**

```css
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(24px, 5vw, 80px);
  height: 64px;
  background: rgba(248, 250, 248, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: transform var(--transition-med), border-color var(--transition-med);
}

.nav--hidden {
  transform: translateY(-100%);
}

.nav--scrolled {
  border-color: var(--color-green-tint);
}

.nav__logo {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--color-text);
  text-decoration: none;
  letter-spacing: -0.02em;
}

.nav__links {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav__links a {
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text);
  text-decoration: none;
  opacity: 0.6;
  transition: opacity var(--transition-fast), color var(--transition-fast);
}

.nav__links a:hover,
.nav__links a.active {
  opacity: 1;
  color: var(--color-green);
}

.nav__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 4px;
}

.nav__hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-text);
  transition: var(--transition-fast);
}

/* Mobile */
@media (max-width: 768px) {
  .nav__links {
    display: none;
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    background: var(--color-bg);
    flex-direction: column;
    gap: 0;
    border-bottom: 1px solid var(--color-green-tint);
  }

  .nav__links.open {
    display: flex;
  }

  .nav__links li a {
    display: block;
    padding: 1rem clamp(24px, 5vw, 80px);
    border-top: 1px solid var(--color-green-tint);
  }

  .nav__hamburger {
    display: flex;
  }
}
```

**Step 4: Create `src/components/Nav.jsx`**

```jsx
import { useEffect, useRef, useState } from 'react'
import './Nav.css'

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'timeline' },
  { label: 'Case Studies', id: 'case-studies' },
  { label: 'Ideas', id: 'ideas' },
  { label: 'Philosophy', id: 'philosophy' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]

export default function Nav() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setHidden(currentY > lastScrollY.current && currentY > 100)
      setScrolled(currentY > 20)
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.4 }
    )

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <nav
      className={`nav${hidden ? ' nav--hidden' : ''}${scrolled ? ' nav--scrolled' : ''}`}
      role="navigation"
    >
      <a href="#hero" className="nav__logo" data-cursor="interactive" data-cursor-label="home">
        Your Name
      </a>

      <ul className={`nav__links${menuOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map(({ label, id }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={handleNavClick}
              data-cursor="interactive"
              data-cursor-label="go"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <button
        className="nav__hamburger"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
        data-cursor="interactive"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}
```

**Step 5: Add Nav to App.jsx**

```jsx
import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <p style={{ paddingTop: '100px', paddingLeft: '40px' }}>Sections coming soon</p>
      </main>
    </>
  )
}

export default App
```

**Step 6: Run tests**

```bash
npm test -- Nav
```
Expected: PASS

**Step 7: Verify in browser**

```bash
npm run dev
```
Scroll down — nav hides. Scroll up — nav reappears.

**Step 8: Commit**

```bash
git add .
git commit -m "feat: add smart sticky nav with anchor links and mobile menu"
```

---

## Task 5: useScrollReveal Hook

**Files:**
- Create: `src/hooks/useScrollReveal.js`
- Create: `src/test/useScrollReveal.test.jsx`

This hook powers the fade-up animation for every section. Build it once, use everywhere.

**Step 1: Write the failing test**

Create `src/test/useScrollReveal.test.jsx`:

```jsx
import { renderHook } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import useScrollReveal from '../hooks/useScrollReveal'

describe('useScrollReveal', () => {
  it('returns a ref', () => {
    const { result } = renderHook(() => useScrollReveal())
    expect(result.current).toBeDefined()
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- useScrollReveal
```
Expected: FAIL

**Step 3: Create `src/hooks/useScrollReveal.js`**

```js
import { useEffect, useRef } from 'react'

export default function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.disconnect()
        }
      },
      { threshold: options.threshold ?? 0.15, ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
```

**Step 4: Run test**

```bash
npm test -- useScrollReveal
```
Expected: PASS

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add useScrollReveal hook for scroll-triggered animations"
```

---

## Task 6: Hero Section

**Files:**
- Create: `src/sections/Hero.jsx`
- Create: `src/sections/Hero.css`
- Create: `src/test/Hero.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

Create `src/test/Hero.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../sections/Hero'

describe('Hero', () => {
  it('renders the hero section with a headline', () => {
    render(<Hero />)
    expect(screen.getByRole('region', { name: /hero/i })).toBeInTheDocument()
  })

  it('renders the marquee ticker', () => {
    render(<Hero />)
    expect(document.querySelector('.hero__ticker')).toBeInTheDocument()
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- Hero
```
Expected: FAIL

**Step 3: Create `src/sections/Hero.css`**

```css
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 clamp(24px, 6vw, 80px);
  overflow: hidden;
}

.hero__content {
  max-width: var(--max-width);
  margin: 0 auto;
  width: 100%;
}

.hero__eyebrow {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 1.2rem;
}

.hero__headline {
  font-size: clamp(2.8rem, 7vw, 6rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: var(--color-text);
  margin-bottom: 1.5rem;
}

.hero__headline em {
  font-style: normal;
  color: var(--color-green);
}

.hero__subtitle {
  font-size: clamp(1rem, 2vw, 1.3rem);
  font-weight: 400;
  color: var(--color-text);
  opacity: 0.65;
  max-width: 560px;
  margin-bottom: 3rem;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  background: var(--color-green);
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.04em;
  text-decoration: none;
  border-radius: 2px;
  transition: background var(--transition-fast), transform var(--transition-fast);
}

.hero__cta:hover {
  background: var(--color-green-dark);
  transform: translateY(-1px);
}

/* Marquee ticker */
.hero__ticker-wrapper {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--color-green);
  padding: 10px 0;
  overflow: hidden;
  display: flex;
}

.hero__ticker {
  display: flex;
  white-space: nowrap;
  animation: marquee 28s linear infinite;
}

.hero__ticker-track {
  display: flex;
  gap: 0;
}

.hero__ticker-item {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: white;
  padding: 0 2rem;
  opacity: 0.9;
}

.hero__ticker-item::after {
  content: '·';
  margin-left: 2rem;
  opacity: 0.5;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

**Step 4: Create `src/sections/Hero.jsx`**

```jsx
import './Hero.css'

const TICKER_ITEMS = [
  'Systems Thinker',
  'User Obsessed',
  'Data-Informed',
  'Zero-to-One',
  'Roadmap Builder',
  'Cross-Functional',
  'Problem First',
  'Outcome Driven',
  'Clear Communicator',
  'Bold Bets',
]

// Duplicate for seamless loop
const TICKER_DOUBLED = [...TICKER_ITEMS, ...TICKER_ITEMS]

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-label="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Product Manager</p>
        <h1 className="hero__headline">
          I build products<br />
          people <em>actually</em> want.
        </h1>
        <p className="hero__subtitle">
          {/* Replace with your real tagline */}
          Obsessed with the gap between user problems and elegant solutions.
          I turn ambiguity into roadmaps and ideas into shipped products.
        </p>
        <a
          href="#about"
          className="hero__cta"
          data-cursor="interactive"
          data-cursor-label="explore"
        >
          See my work
        </a>
      </div>

      <div className="hero__ticker-wrapper" aria-hidden="true">
        <div className="hero__ticker">
          <div className="hero__ticker-track">
            {TICKER_DOUBLED.map((item, i) => (
              <span key={i} className="hero__ticker-item">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Step 5: Add Hero to App.jsx**

```jsx
import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
      </main>
    </>
  )
}

export default App
```

**Step 6: Run tests**

```bash
npm test -- Hero
```
Expected: PASS

**Step 7: Verify in browser — check ticker scrolls smoothly**

```bash
npm run dev
```

**Step 8: Commit**

```bash
git add .
git commit -m "feat: add Hero section with headline and marquee ticker"
```

---

## Task 7: About Section

**Files:**
- Create: `src/sections/About.jsx`
- Create: `src/sections/About.css`
- Create: `src/test/About.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

```jsx
// src/test/About.test.jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import About from '../sections/About'

describe('About', () => {
  it('renders the about section', () => {
    render(<About />)
    expect(screen.getByRole('region', { name: /about/i })).toBeInTheDocument()
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- About
```

**Step 3: Create `src/sections/About.css`**

```css
.about {
  background: var(--color-green-tint);
}

.about__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.about__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 1.5rem;
}

.about__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.about__body {
  font-size: 1.05rem;
  line-height: 1.75;
  opacity: 0.8;
  margin-bottom: 1.5rem;
}

.about__accent {
  font-family: var(--font-accent);
  font-size: 1.15rem;
  font-style: italic;
  color: var(--color-green-dark);
  border-left: 3px solid var(--color-gold);
  padding-left: 1rem;
  margin-top: 2rem;
}

.about__visual {
  aspect-ratio: 4/5;
  background: var(--color-green-tint);
  border: 2px solid var(--color-green);
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  color: var(--color-green);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

@media (max-width: 768px) {
  .about__inner {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .about__visual {
    aspect-ratio: 3/2;
    order: -1;
  }
}
```

**Step 4: Create `src/sections/About.jsx`**

```jsx
import useScrollReveal from '../hooks/useScrollReveal'
import './About.css'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" aria-label="about">
      <div className="section-container">
        <div className="about__inner reveal" ref={ref}>
          <div className="about__text">
            <p className="about__label">About</p>
            <h2 className="about__heading">
              {/* Replace with your real heading */}
              More than a PM.<br />A builder of clarity.
            </h2>
            <p className="about__body">
              {/* Replace with your real bio */}
              I'm a Product Manager who sits at the intersection of data, design, and
              human behavior. I believe the best products don't just solve problems —
              they make people feel understood. I bring relentless curiosity,
              cross-functional fluency, and a bias toward shipping.
            </p>
            <p className="about__accent">
              "I'm not here to manage products. I'm here to make them matter."
            </p>
          </div>
          <div className="about__visual" aria-hidden="true">
            {/* Replace with your photo: <img src="/photo.jpg" alt="Your name" /> */}
            Photo placeholder
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Step 5: Add About to App.jsx**

Add `<About />` after `<Hero />` in `<main>`.

**Step 6: Run tests and verify in browser**

```bash
npm test -- About
npm run dev
```

**Step 7: Commit**

```bash
git add .
git commit -m "feat: add About section"
```

---

## Task 8: Career Timeline Section

**Files:**
- Create: `src/sections/Timeline.jsx`
- Create: `src/sections/Timeline.css`
- Create: `src/test/Timeline.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

```jsx
// src/test/Timeline.test.jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Timeline from '../sections/Timeline'

describe('Timeline', () => {
  it('renders timeline section', () => {
    render(<Timeline />)
    expect(screen.getByRole('region', { name: /experience/i })).toBeInTheDocument()
  })

  it('renders at least one role card', () => {
    render(<Timeline />)
    expect(document.querySelectorAll('.timeline__card').length).toBeGreaterThan(0)
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- Timeline
```

**Step 3: Create `src/sections/Timeline.css`**

```css
.timeline {
  background: var(--color-bg);
}

.timeline__header {
  margin-bottom: 4rem;
}

.timeline__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.timeline__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

.timeline__list {
  display: flex;
  flex-direction: column;
  gap: 1.5px;
  border-left: 2px solid var(--color-green-tint);
  padding-left: 2rem;
}

.timeline__card {
  position: relative;
  padding: 1.75rem 2rem;
  background: white;
  border: 1px solid var(--color-green-tint);
  border-radius: 2px;
  cursor: pointer;
  transition: border-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
}

.timeline__card::before {
  content: '';
  position: absolute;
  left: -2.6rem;
  top: 1.75rem;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-green-tint);
  border: 2px solid var(--color-green);
  transition: background var(--transition-fast);
}

.timeline__card:hover,
.timeline__card.expanded {
  border-color: var(--color-green);
  transform: translateX(4px);
  box-shadow: 0 4px 24px rgba(51, 129, 47, 0.08);
}

.timeline__card.expanded::before {
  background: var(--color-green);
}

.timeline__card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.timeline__role {
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 0.25rem;
}

.timeline__company {
  font-size: 0.9rem;
  color: var(--color-green);
  font-weight: 600;
}

.timeline__dates {
  font-size: 0.78rem;
  color: var(--color-text);
  opacity: 0.5;
  white-space: nowrap;
  font-weight: 500;
  letter-spacing: 0.04em;
}

.timeline__summary {
  margin-top: 0.75rem;
  font-size: 0.95rem;
  opacity: 0.7;
  line-height: 1.6;
}

.timeline__detail {
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--transition-slow), opacity var(--transition-med);
  opacity: 0;
}

.timeline__card.expanded .timeline__detail {
  max-height: 400px;
  opacity: 1;
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-green-tint);
}

.timeline__detail-text {
  font-size: 0.95rem;
  line-height: 1.75;
  opacity: 0.75;
}

.timeline__expand-hint {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-gold);
  font-weight: 600;
  margin-top: 0.5rem;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.timeline__card:hover .timeline__expand-hint {
  opacity: 1;
}
```

**Step 4: Create `src/sections/Timeline.jsx`**

```jsx
import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Timeline.css'

// Replace these with your real experience
const ROLES = [
  {
    id: 1,
    role: 'Senior Product Manager',
    company: 'Company Name',
    dates: '2022 — Present',
    summary: 'Led 0-to-1 development of [product]. Drove 40% improvement in activation.',
    detail: 'Replace with your full description: what you built, how you led, what outcomes you drove. Be specific — metrics, team size, scope.',
  },
  {
    id: 2,
    role: 'Product Manager',
    company: 'Company Name',
    dates: '2020 — 2022',
    summary: 'Owned the [feature area] roadmap. Launched [X] features serving [N] users.',
    detail: 'Replace with your full description.',
  },
  {
    id: 3,
    role: 'Associate Product Manager',
    company: 'Company Name',
    dates: '2018 — 2020',
    summary: 'Started career building [product]. Learned to lead without authority.',
    detail: 'Replace with your full description.',
  },
]

export default function Timeline() {
  const [expanded, setExpanded] = useState(null)
  const ref = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="timeline" aria-label="experience">
      <div className="section-container timeline">
        <div className="timeline__header reveal" ref={ref}>
          <p className="timeline__label">Experience</p>
          <h2 className="timeline__heading">Where I've built things.</h2>
        </div>

        <div className="timeline__list">
          {ROLES.map((item, i) => (
            <TimelineCard
              key={item.id}
              item={item}
              isExpanded={expanded === item.id}
              onToggle={() => toggle(item.id)}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ item, isExpanded, onToggle, delay }) {
  const ref = useScrollReveal()

  return (
    <article
      className={`timeline__card reveal${isExpanded ? ' expanded' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={onToggle}
      data-cursor="interactive"
      data-cursor-label={isExpanded ? 'close' : 'read'}
      role="button"
      aria-expanded={isExpanded}
    >
      <div className="timeline__card-header">
        <div>
          <p className="timeline__role">{item.role}</p>
          <p className="timeline__company">{item.company}</p>
        </div>
        <span className="timeline__dates">{item.dates}</span>
      </div>
      <p className="timeline__summary">{item.summary}</p>
      <p className="timeline__expand-hint">{isExpanded ? 'Collapse' : 'Read more'}</p>
      <div className="timeline__detail">
        <p className="timeline__detail-text">{item.detail}</p>
      </div>
    </article>
  )
}
```

**Step 5: Add Timeline to App.jsx**

Add `<Timeline />` after `<About />`.

**Step 6: Run tests**

```bash
npm test -- Timeline
```
Expected: PASS

**Step 7: Verify expand/collapse works in browser, verify cursor label changes**

**Step 8: Commit**

```bash
git add .
git commit -m "feat: add Career Timeline section with expandable cards"
```

---

## Task 9: Case Studies Section

**Files:**
- Create: `src/sections/CaseStudies.jsx`
- Create: `src/sections/CaseStudies.css`
- Create: `src/test/CaseStudies.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

```jsx
// src/test/CaseStudies.test.jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CaseStudies from '../sections/CaseStudies'

describe('CaseStudies', () => {
  it('renders case studies section', () => {
    render(<CaseStudies />)
    expect(screen.getByRole('region', { name: /case studies/i })).toBeInTheDocument()
  })

  it('renders at least one case study card', () => {
    render(<CaseStudies />)
    expect(document.querySelectorAll('.case-study__card').length).toBeGreaterThan(0)
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- CaseStudies
```

**Step 3: Create `src/sections/CaseStudies.css`**

```css
.case-studies {
  background: var(--color-green-tint);
}

.case-studies__header {
  margin-bottom: 4rem;
}

.case-studies__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.case-studies__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

.case-studies__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 2rem;
}

.case-study__card {
  background: white;
  border: 1px solid var(--color-green-tint);
  border-radius: 2px;
  overflow: hidden;
  cursor: pointer;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast), transform var(--transition-fast);
}

.case-study__card:hover {
  border-color: var(--color-green);
  box-shadow: 0 8px 40px rgba(51, 129, 47, 0.1);
  transform: translateY(-3px);
}

.case-study__card-top {
  padding: 2rem;
  border-bottom: 1px solid var(--color-green-tint);
}

.case-study__tag {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: white;
  background: var(--color-green);
  padding: 3px 10px;
  border-radius: 2px;
  display: inline-block;
  margin-bottom: 1rem;
}

.case-study__title {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 0.5rem;
}

.case-study__hook {
  font-size: 0.92rem;
  opacity: 0.65;
  line-height: 1.6;
}

.case-study__breakdown {
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--transition-slow);
}

.case-study__card.expanded .case-study__breakdown {
  max-height: 600px;
}

.case-study__breakdown-inner {
  padding: 2rem;
  display: grid;
  gap: 1.25rem;
}

.case-study__step {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem;
  align-items: start;
}

.case-study__step-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-gold);
  padding-top: 2px;
  white-space: nowrap;
}

.case-study__step-text {
  font-size: 0.92rem;
  line-height: 1.65;
  opacity: 0.75;
}

.case-study__toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-green);
  border-top: 1px solid var(--color-green-tint);
  transition: color var(--transition-fast);
}

.case-study__card:hover .case-study__toggle {
  color: var(--color-green-dark);
}
```

**Step 4: Create `src/sections/CaseStudies.jsx`**

```jsx
import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './CaseStudies.css'

// Replace with your real case studies
const CASE_STUDIES = [
  {
    id: 1,
    tag: 'Mobile · 0 to 1',
    title: 'Case Study Title One',
    hook: 'One line hook — what was the challenge and why it mattered.',
    problem: 'Replace: Describe the user problem. Be specific about who was affected and how you discovered it.',
    insight: 'Replace: What non-obvious insight unlocked the solution? What did research, data, or user conversations reveal?',
    solution: 'Replace: What did you build? How did you prioritize and scope it? What was the key decision?',
    outcome: 'Replace: What happened after launch? Specific metrics, qualitative wins, or behavioral change.',
  },
  {
    id: 2,
    tag: 'Platform · Growth',
    title: 'Case Study Title Two',
    hook: 'One line hook.',
    problem: 'Replace with your real content.',
    insight: 'Replace with your real content.',
    solution: 'Replace with your real content.',
    outcome: 'Replace with your real content.',
  },
  {
    id: 3,
    tag: 'B2B · Retention',
    title: 'Case Study Title Three',
    hook: 'One line hook.',
    problem: 'Replace with your real content.',
    insight: 'Replace with your real content.',
    solution: 'Replace with your real content.',
    outcome: 'Replace with your real content.',
  },
]

export default function CaseStudies() {
  const [expanded, setExpanded] = useState(null)
  const ref = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="case-studies" aria-label="case studies">
      <div className="section-container case-studies">
        <div className="case-studies__header reveal" ref={ref}>
          <p className="case-studies__label">Case Studies</p>
          <h2 className="case-studies__heading">Problems I've solved.</h2>
        </div>

        <div className="case-studies__grid">
          {CASE_STUDIES.map((cs, i) => (
            <CaseStudyCard
              key={cs.id}
              cs={cs}
              isExpanded={expanded === cs.id}
              onToggle={() => toggle(cs.id)}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudyCard({ cs, isExpanded, onToggle, delay }) {
  const ref = useScrollReveal()

  return (
    <article
      className={`case-study__card reveal${isExpanded ? ' expanded' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      data-cursor="interactive"
      data-cursor-label={isExpanded ? 'close' : 'explore'}
    >
      <div className="case-study__card-top" onClick={onToggle}>
        <span className="case-study__tag">{cs.tag}</span>
        <h3 className="case-study__title">{cs.title}</h3>
        <p className="case-study__hook">{cs.hook}</p>
      </div>

      <div className="case-study__breakdown">
        <div className="case-study__breakdown-inner">
          {[
            { label: 'Problem', text: cs.problem },
            { label: 'Insight', text: cs.insight },
            { label: 'Solution', text: cs.solution },
            { label: 'Outcome', text: cs.outcome },
          ].map(({ label, text }) => (
            <div key={label} className="case-study__step">
              <span className="case-study__step-label">{label}</span>
              <p className="case-study__step-text">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="case-study__toggle" onClick={onToggle} role="button" aria-expanded={isExpanded}>
        {isExpanded ? 'Collapse' : 'Read breakdown'}
      </div>
    </article>
  )
}
```

**Step 5: Add CaseStudies to App.jsx**

**Step 6: Run tests and verify**

```bash
npm test -- CaseStudies
npm run dev
```

**Step 7: Commit**

```bash
git add .
git commit -m "feat: add Case Studies section with expandable breakdown cards"
```

---

## Task 10: Ideas Section with Interactive Demos

**Files:**
- Create: `src/sections/Ideas.jsx`
- Create: `src/sections/Ideas.css`
- Create: `src/demos/IdeaDemo1.jsx`
- Create: `src/demos/IdeaDemo2.jsx`
- Create: `src/demos/IdeaDemo3.jsx`
- Create: `src/demos/Demo.css`
- Create: `src/test/Ideas.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

```jsx
// src/test/Ideas.test.jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Ideas from '../sections/Ideas'

describe('Ideas', () => {
  it('renders ideas section', () => {
    render(<Ideas />)
    expect(screen.getByRole('region', { name: /ideas/i })).toBeInTheDocument()
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- Ideas
```

**Step 3: Create shared demo styles `src/demos/Demo.css`**

```css
.demo {
  background: var(--color-bg);
  border: 1px solid var(--color-green-tint);
  border-radius: 4px;
  padding: 1.5rem;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: 0.9rem;
}

.demo__title {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.5rem;
}

.demo__btn {
  padding: 0.5rem 1rem;
  background: var(--color-green);
  color: white;
  border: none;
  border-radius: 2px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition-fast);
  align-self: flex-start;
}

.demo__btn:hover {
  background: var(--color-green-dark);
}

.demo__btn--secondary {
  background: transparent;
  color: var(--color-green);
  border: 1.5px solid var(--color-green);
}

.demo__btn--secondary:hover {
  background: var(--color-green-tint);
}

.demo__output {
  padding: 1rem;
  background: var(--color-green-tint);
  border-radius: 2px;
  font-size: 0.88rem;
  line-height: 1.6;
  flex: 1;
}

.demo__row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.demo__tag {
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 0.78rem;
  font-weight: 600;
  background: var(--color-green-tint);
  color: var(--color-green-dark);
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast);
}

.demo__tag.active {
  background: var(--color-green);
  color: white;
}

.demo__input {
  padding: 0.5rem 0.75rem;
  border: 1.5px solid var(--color-green-tint);
  border-radius: 2px;
  font-size: 0.88rem;
  font-family: var(--font-body);
  outline: none;
  transition: border-color var(--transition-fast);
  flex: 1;
}

.demo__input:focus {
  border-color: var(--color-green);
}
```

**Step 4: Create placeholder demo components**

These are placeholder demos — you will replace them with your actual product ideas after the portfolio structure is built.

`src/demos/IdeaDemo1.jsx`:
```jsx
import { useState } from 'react'
import './Demo.css'

// Replace this entire demo with your first product idea prototype
export default function IdeaDemo1() {
  const [selected, setSelected] = useState([])

  const options = ['Feature A', 'Feature B', 'Feature C', 'Feature D']

  const toggle = (item) =>
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    )

  return (
    <div className="demo" data-cursor="demo">
      <p className="demo__title">Interactive Prototype — Idea 1</p>
      <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>
        Select your priorities (placeholder interaction):
      </p>
      <div className="demo__row">
        {options.map((opt) => (
          <span
            key={opt}
            className={`demo__tag${selected.includes(opt) ? ' active' : ''}`}
            onClick={() => toggle(opt)}
            role="button"
          >
            {opt}
          </span>
        ))}
      </div>
      {selected.length > 0 && (
        <div className="demo__output">
          Selected: {selected.join(', ')} — Replace this with a meaningful demo response.
        </div>
      )}
    </div>
  )
}
```

`src/demos/IdeaDemo2.jsx`:
```jsx
import { useState } from 'react'
import './Demo.css'

// Replace this entire demo with your second product idea prototype
export default function IdeaDemo2() {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="demo" data-cursor="demo">
      <p className="demo__title">Interactive Prototype — Idea 2</p>
      <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>
        Try the core interaction (placeholder):
      </p>
      <div className="demo__row">
        <input
          className="demo__input"
          placeholder="Type something..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="demo__btn" onClick={() => setSubmitted(true)}>
          Submit
        </button>
      </div>
      {submitted && value && (
        <div className="demo__output">
          You entered: "{value}" — Replace with your real prototype logic.
        </div>
      )}
    </div>
  )
}
```

`src/demos/IdeaDemo3.jsx`:
```jsx
import { useState } from 'react'
import './Demo.css'

// Replace this entire demo with your third product idea prototype
export default function IdeaDemo3() {
  const [step, setStep] = useState(0)
  const steps = [
    'Step 1: Replace with your real flow description.',
    'Step 2: Each step should show a meaningful UI state.',
    'Step 3: End state — show the outcome of the product idea.',
  ]

  return (
    <div className="demo" data-cursor="demo">
      <p className="demo__title">Interactive Prototype — Idea 3</p>
      <div className="demo__output">{steps[step]}</div>
      <div className="demo__row">
        {step > 0 && (
          <button className="demo__btn demo__btn--secondary" onClick={() => setStep((s) => s - 1)}>
            Back
          </button>
        )}
        {step < steps.length - 1 && (
          <button className="demo__btn" onClick={() => setStep((s) => s + 1)}>
            Next
          </button>
        )}
        {step === steps.length - 1 && (
          <button className="demo__btn demo__btn--secondary" onClick={() => setStep(0)}>
            Restart
          </button>
        )}
      </div>
    </div>
  )
}
```

**Step 5: Create `src/sections/Ideas.css`**

```css
.ideas {
  background: var(--color-bg);
}

.ideas__header {
  margin-bottom: 4rem;
}

.ideas__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.ideas__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

.ideas__list {
  display: flex;
  flex-direction: column;
  gap: 6rem;
}

.idea {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.idea:nth-child(even) {
  direction: rtl;
}

.idea:nth-child(even) > * {
  direction: ltr;
}

.idea__number {
  font-size: 4rem;
  font-weight: 900;
  color: var(--color-green-tint);
  line-height: 1;
  margin-bottom: 1rem;
  letter-spacing: -0.04em;
}

.idea__tag {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 0.75rem;
}

.idea__title {
  font-size: clamp(1.4rem, 2.5vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.idea__problem {
  font-size: 0.95rem;
  line-height: 1.75;
  opacity: 0.7;
  margin-bottom: 1.5rem;
}

.idea__thinking {
  background: var(--color-green-tint);
  border-left: 3px solid var(--color-green);
  padding: 1rem 1.25rem;
  border-radius: 0 2px 2px 0;
  font-size: 0.88rem;
  line-height: 1.7;
  opacity: 0.85;
  margin-bottom: 1.5rem;
}

.idea__thinking-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-green-dark);
  margin-bottom: 0.5rem;
}

.idea__demo-wrapper {
  position: sticky;
  top: 100px;
}

@media (max-width: 900px) {
  .idea,
  .idea:nth-child(even) {
    grid-template-columns: 1fr;
    direction: ltr;
  }

  .idea__demo-wrapper {
    position: static;
  }
}
```

**Step 6: Create `src/sections/Ideas.jsx`**

```jsx
import useScrollReveal from '../hooks/useScrollReveal'
import IdeaDemo1 from '../demos/IdeaDemo1'
import IdeaDemo2 from '../demos/IdeaDemo2'
import IdeaDemo3 from '../demos/IdeaDemo3'
import './Ideas.css'

// Replace with your real product ideas
const IDEAS = [
  {
    id: 1,
    number: '01',
    tag: 'Consumer · Mobile',
    title: 'Your First Product Idea',
    problem: 'Replace: Describe the user problem you are obsessing over. Who has this pain? How did you discover it? Why does it matter?',
    thinking: 'Replace: Walk through your reasoning. What did you learn? What assumptions did you challenge? What\'s the insight that led to your approach?',
    Demo: IdeaDemo1,
  },
  {
    id: 2,
    number: '02',
    tag: 'B2B · Productivity',
    title: 'Your Second Product Idea',
    problem: 'Replace: The user problem for idea two.',
    thinking: 'Replace: Your thinking process for idea two.',
    Demo: IdeaDemo2,
  },
  {
    id: 3,
    number: '03',
    tag: 'Platform · Data',
    title: 'Your Third Product Idea',
    problem: 'Replace: The user problem for idea three.',
    thinking: 'Replace: Your thinking process for idea three.',
    Demo: IdeaDemo3,
  },
]

export default function Ideas() {
  const ref = useScrollReveal()

  return (
    <section id="ideas" aria-label="ideas">
      <div className="section-container ideas">
        <div className="ideas__header reveal" ref={ref}>
          <p className="ideas__label">Ideas</p>
          <h2 className="ideas__heading">Products I'd build.</h2>
        </div>

        <div className="ideas__list">
          {IDEAS.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      </div>
    </section>
  )
}

function IdeaCard({ idea }) {
  const ref = useScrollReveal()
  const { Demo } = idea

  return (
    <div className="idea reveal" ref={ref}>
      <div className="idea__content">
        <p className="idea__number">{idea.number}</p>
        <p className="idea__tag">{idea.tag}</p>
        <h3 className="idea__title">{idea.title}</h3>
        <p className="idea__problem">{idea.problem}</p>
        <div className="idea__thinking">
          <p className="idea__thinking-label">My thinking</p>
          {idea.thinking}
        </div>
      </div>
      <div className="idea__demo-wrapper">
        <Demo />
      </div>
    </div>
  )
}
```

**Step 7: Add Ideas to App.jsx**

**Step 8: Run tests and verify**

```bash
npm test -- Ideas
npm run dev
```
Check that demos are interactive, cursor changes to demo state on hover.

**Step 9: Commit**

```bash
git add .
git commit -m "feat: add Ideas section with inline interactive prototype demos"
```

---

## Task 11: Philosophy Section

**Files:**
- Create: `src/sections/Philosophy.jsx`
- Create: `src/sections/Philosophy.css`
- Modify: `src/App.jsx`

**Step 1: Create `src/sections/Philosophy.css`**

```css
.philosophy {
  background: var(--color-green-dark);
  color: white;
  overflow: hidden;
}

.philosophy__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 3rem;
}

.philosophy__mantras {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.philosophy__mantra {
  padding: 2.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: grid;
  grid-template-columns: 3rem 1fr;
  gap: 2rem;
  align-items: start;
}

.philosophy__mantra:first-child {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.philosophy__mantra-num {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-gold);
  opacity: 0.8;
  padding-top: 0.4rem;
  letter-spacing: 0.08em;
}

.philosophy__mantra-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.philosophy__mantra-text {
  font-family: var(--font-accent);
  font-size: clamp(1.4rem, 3vw, 2.2rem);
  font-weight: 600;
  font-style: italic;
  line-height: 1.25;
  color: white;
  transition: color var(--transition-fast);
}

.philosophy__mantra:hover .philosophy__mantra-text {
  color: var(--color-gold);
}

.philosophy__mantra-sub {
  font-size: 0.88rem;
  opacity: 0.55;
  line-height: 1.6;
  font-style: normal;
  font-family: var(--font-body);
}

@media (max-width: 600px) {
  .philosophy__mantra {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
}
```

**Step 2: Create `src/sections/Philosophy.jsx`**

```jsx
import useScrollReveal from '../hooks/useScrollReveal'
import './Philosophy.css'

// Replace with your real product mantras
const MANTRAS = [
  {
    text: 'Fall in love with the problem, not the solution.',
    sub: 'Solutions age. Problems persist. Stay anchored to what users actually need.',
  },
  {
    text: 'Clarity is a product feature.',
    sub: 'If users are confused, the product failed — not the user.',
  },
  {
    text: 'Ship to learn, not to launch.',
    sub: 'The best roadmap is built from real usage data, not guesses.',
  },
  {
    text: 'Say no to protect the yes.',
    sub: 'Focus is a strategy. Every yes to something mediocre is a no to something great.',
  },
  {
    text: 'The best PM is invisible at launch.',
    sub: 'Great product leadership shows in team confidence and clean execution.',
  },
]

export default function Philosophy() {
  const ref = useScrollReveal()

  return (
    <section id="philosophy" aria-label="philosophy">
      <div className="section-container philosophy">
        <p className="philosophy__label">Philosophy</p>
        <div className="philosophy__mantras reveal" ref={ref}>
          {MANTRAS.map((mantra, i) => (
            <div key={i} className="philosophy__mantra">
              <span className="philosophy__mantra-num">0{i + 1}</span>
              <div className="philosophy__mantra-content">
                <p className="philosophy__mantra-text">{mantra.text}</p>
                <p className="philosophy__mantra-sub">{mantra.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Step 3: Add Philosophy to App.jsx**

**Step 4: Verify in browser — dark background, gold accents, italic serif font for mantras**

```bash
npm run dev
```

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add Philosophy section with editorial mantras"
```

---

## Task 12: Skills & Tools Section

**Files:**
- Create: `src/sections/Skills.jsx`
- Create: `src/sections/Skills.css`
- Modify: `src/App.jsx`

**Step 1: Create `src/sections/Skills.css`**

```css
.skills {
  background: var(--color-bg);
}

.skills__header {
  margin-bottom: 4rem;
}

.skills__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.75rem;
}

.skills__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
}

.skills__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}

.skills__category {
  background: white;
  border: 1px solid var(--color-green-tint);
  border-radius: 2px;
  padding: 2rem;
  transition: border-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
}

.skills__category:hover {
  border-color: var(--color-green);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(51, 129, 47, 0.08);
}

.skills__category-icon {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  width: 44px;
  height: 44px;
  background: var(--color-green-tint);
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.skills__category-name {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 1.25rem;
}

.skills__items {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.skills__item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.92rem;
  font-weight: 500;
}

.skills__item-bar {
  flex: 1;
  height: 3px;
  background: var(--color-green-tint);
  border-radius: 100px;
  overflow: hidden;
}

.skills__item-fill {
  height: 100%;
  background: var(--color-green);
  border-radius: 100px;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.skills__category:hover .skills__item-fill {
  transform: scaleX(1);
}

.skills__item-name {
  min-width: 120px;
}
```

**Step 2: Create `src/sections/Skills.jsx`**

```jsx
import useScrollReveal from '../hooks/useScrollReveal'
import './Skills.css'

// Replace with your real skills
const CATEGORIES = [
  {
    icon: '◈',
    name: 'Product Strategy',
    items: [
      { name: 'Roadmapping', level: 0.95 },
      { name: 'OKR Setting', level: 0.9 },
      { name: 'Market Research', level: 0.85 },
      { name: 'Competitive Analysis', level: 0.88 },
    ],
  },
  {
    icon: '⬡',
    name: 'Execution',
    items: [
      { name: 'Agile / Scrum', level: 0.95 },
      { name: 'Sprint Planning', level: 0.92 },
      { name: 'Stakeholder Mgmt', level: 0.9 },
      { name: 'Go-to-Market', level: 0.85 },
    ],
  },
  {
    icon: '◎',
    name: 'Discovery',
    items: [
      { name: 'User Interviews', level: 0.95 },
      { name: 'Usability Testing', level: 0.88 },
      { name: 'Jobs-to-be-Done', level: 0.9 },
      { name: 'A/B Testing', level: 0.82 },
    ],
  },
  {
    icon: '◇',
    name: 'Tools',
    items: [
      { name: 'Figma', level: 0.85 },
      { name: 'Jira / Linear', level: 0.95 },
      { name: 'Amplitude / Mixpanel', level: 0.88 },
      { name: 'SQL', level: 0.75 },
    ],
  },
]

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" aria-label="skills">
      <div className="section-container skills">
        <div className="skills__header reveal" ref={ref}>
          <p className="skills__label">Skills & Tools</p>
          <h2 className="skills__heading">How I work.</h2>
        </div>

        <div className="skills__grid">
          {CATEGORIES.map((cat, i) => (
            <SkillCategory key={cat.name} cat={cat} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCategory({ cat, delay }) {
  const ref = useScrollReveal()

  return (
    <div
      className="skills__category reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      data-cursor="interactive"
      data-cursor-label="hover"
    >
      <div className="skills__category-icon" aria-hidden="true">{cat.icon}</div>
      <p className="skills__category-name">{cat.name}</p>
      <div className="skills__items">
        {cat.items.map((item) => (
          <div key={item.name} className="skills__item">
            <span className="skills__item-name">{item.name}</span>
            <div className="skills__item-bar">
              <div
                className="skills__item-fill"
                style={{ width: `${item.level * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

**Step 3: Add Skills to App.jsx**

**Step 4: Verify in browser — bars animate on card hover**

```bash
npm run dev
```

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add Skills and Tools section with animated category cards"
```

---

## Task 13: Contact Section

**Files:**
- Create: `src/sections/Contact.jsx`
- Create: `src/sections/Contact.css`
- Create: `src/test/Contact.test.jsx`
- Modify: `src/App.jsx`

**Step 1: Write the failing test**

```jsx
// src/test/Contact.test.jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Contact from '../sections/Contact'

describe('Contact', () => {
  it('renders contact section', () => {
    render(<Contact />)
    expect(screen.getByRole('region', { name: /contact/i })).toBeInTheDocument()
  })

  it('has a resume download link', () => {
    render(<Contact />)
    const link = document.querySelector('a[download]')
    expect(link).toBeInTheDocument()
  })

  it('has a mailto link', () => {
    render(<Contact />)
    const link = document.querySelector('a[href^="mailto:"]')
    expect(link).toBeInTheDocument()
  })

  it('has a tel link', () => {
    render(<Contact />)
    const link = document.querySelector('a[href^="tel:"]')
    expect(link).toBeInTheDocument()
  })
})
```

**Step 2: Run test to verify it fails**

```bash
npm test -- Contact
```

**Step 3: Create `src/sections/Contact.css`**

```css
.contact {
  background: var(--color-green-tint);
}

.contact__inner {
  max-width: 640px;
}

.contact__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 1rem;
}

.contact__heading {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.contact__sub {
  font-size: 1rem;
  opacity: 0.65;
  margin-bottom: 3rem;
  line-height: 1.65;
}

.contact__links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact__link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  background: white;
  border: 1px solid var(--color-green-tint);
  border-radius: 2px;
  text-decoration: none;
  color: var(--color-text);
  font-weight: 500;
  transition: border-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
}

.contact__link:hover {
  border-color: var(--color-green);
  transform: translateX(6px);
  box-shadow: 0 4px 20px rgba(51, 129, 47, 0.08);
}

.contact__link-icon {
  width: 40px;
  height: 40px;
  background: var(--color-green-tint);
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.contact__link-text {
  flex: 1;
}

.contact__link-label {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-green);
  margin-bottom: 0.15rem;
}

.contact__link-value {
  font-size: 0.95rem;
  font-weight: 500;
}

.contact__link-arrow {
  font-size: 1.1rem;
  color: var(--color-gold);
  transition: transform var(--transition-fast);
}

.contact__link:hover .contact__link-arrow {
  transform: translateX(3px);
}

.contact__footer {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(51, 129, 47, 0.15);
  font-size: 0.8rem;
  opacity: 0.4;
}
```

**Step 4: Create `src/sections/Contact.jsx`**

```jsx
import useScrollReveal from '../hooks/useScrollReveal'
import './Contact.css'

// Replace with your real contact information
const CONTACT_INFO = {
  phone: '+1 (555) 000-0000',
  phoneHref: 'tel:+15550000000',
  email: 'your@email.com',
  emailHref: 'mailto:your@email.com',
}

export default function Contact() {
  const ref = useScrollReveal()

  return (
    <section id="contact" aria-label="contact">
      <div className="section-container contact">
        <div className="contact__inner reveal" ref={ref}>
          <p className="contact__label">Contact</p>
          <h2 className="contact__heading">Let's build something.</h2>
          <p className="contact__sub">
            I'm always open to conversations about interesting problems,
            new roles, and ambitious ideas. Reach out — I respond to everything.
          </p>

          <div className="contact__links">
            <a
              href={CONTACT_INFO.phoneHref}
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="call"
            >
              <div className="contact__link-icon" aria-hidden="true">📞</div>
              <div className="contact__link-text">
                <p className="contact__link-label">Phone</p>
                <p className="contact__link-value">{CONTACT_INFO.phone}</p>
              </div>
              <span className="contact__link-arrow">→</span>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="email"
            >
              <div className="contact__link-icon" aria-hidden="true">✉️</div>
              <div className="contact__link-text">
                <p className="contact__link-label">Email</p>
                <p className="contact__link-value">{CONTACT_INFO.email}</p>
              </div>
              <span className="contact__link-arrow">→</span>
            </a>

            <a
              href="/resume.pdf"
              download
              className="contact__link"
              data-cursor="interactive"
              data-cursor-label="download"
            >
              <div className="contact__link-icon" aria-hidden="true">📄</div>
              <div className="contact__link-text">
                <p className="contact__link-label">Resume</p>
                <p className="contact__link-value">Download PDF</p>
              </div>
              <span className="contact__link-arrow">↓</span>
            </a>
          </div>

          <p className="contact__footer">
            Built with React + Vite · Deployed on Vercel
          </p>
        </div>
      </div>
    </section>
  )
}
```

**Step 5: Add Contact to App.jsx — final App.jsx**

```jsx
import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Timeline from './sections/Timeline'
import CaseStudies from './sections/CaseStudies'
import Ideas from './sections/Ideas'
import Philosophy from './sections/Philosophy'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Timeline />
        <CaseStudies />
        <Ideas />
        <Philosophy />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default App
```

**Step 6: Run tests**

```bash
npm test -- Contact
```
Expected: PASS — all 4 tests pass

**Step 7: Verify contact links in browser on mobile emulation**

Open DevTools → toggle mobile view → verify phone number is tappable, email opens mail client, resume link downloads.

**Step 8: Commit**

```bash
git add .
git commit -m "feat: add Contact section with phone, email, and resume download"
```

---

## Task 14: Add Resume Placeholder & Final Polish

**Files:**
- Create: `public/resume.pdf` (placeholder — user replaces with real PDF)
- Modify: `src/components/Nav.jsx` — update "Your Name" to real name placeholder comment
- Review: all sections for spacing/visual consistency

**Step 1: Create a placeholder resume PDF note**

Since you cannot generate a PDF here, create a README note instead:

Create `public/RESUME_PLACEHOLDER.txt`:
```
Place your resume PDF here as: public/resume.pdf
It will be accessible at /resume.pdf and downloadable from the Contact section.
```

**Step 2: Run full test suite**

```bash
npm test
```
Expected: All tests PASS

**Step 3: Run full visual review**

```bash
npm run dev
```

Check each section:
- [ ] Hero: headline, subtitle, marquee ticker scrolling
- [ ] Nav: hides on scroll down, reappears on scroll up, anchor links work
- [ ] About: text and visual placeholder align
- [ ] Timeline: cards expand/collapse, cursor changes
- [ ] Case Studies: cards expand with breakdown
- [ ] Ideas: demos are interactive, cursor changes to demo state
- [ ] Philosophy: dark section, gold accents, serif italic mantras
- [ ] Skills: bars animate on hover
- [ ] Contact: all three links present

**Step 4: Commit**

```bash
git add .
git commit -m "chore: add resume placeholder and complete full portfolio build"
```

---

## Task 15: Vercel Deployment

**Files:**
- Create: `vercel.json`

**Step 1: Create `vercel.json`**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**Step 2: Build locally to verify no errors**

```bash
npm run build
```
Expected: `dist/` folder created, no build errors

**Step 3: Deploy to Vercel**

Option A — via Vercel CLI:
```bash
npm install -g vercel
vercel
```
Follow prompts: link to your Vercel account, set project name, confirm settings.

Option B — via GitHub:
1. Push repo to GitHub: `git remote add origin <your-repo-url> && git push -u origin main`
2. Go to vercel.com → New Project → Import your repo
3. Vercel auto-detects Vite — click Deploy

**Step 4: Verify live URL works**

Visit the Vercel URL. Check:
- All sections render
- Custom cursor works
- Resume download link works (after you add your real PDF)

**Step 5: Final commit**

```bash
git add vercel.json
git commit -m "chore: add Vercel config for deployment"
```

---

## Personalization Checklist (After Build)

Once the portfolio is built, replace all placeholder content:

- [ ] `src/sections/Hero.jsx` — headline and subtitle
- [ ] `src/sections/About.jsx` — bio paragraph and quote, photo
- [ ] `src/sections/Timeline.jsx` — ROLES array with real experience
- [ ] `src/sections/CaseStudies.jsx` — CASE_STUDIES array with real content
- [ ] `src/sections/Ideas.jsx` — IDEAS array with real product concepts
- [ ] `src/demos/IdeaDemo1.jsx`, `IdeaDemo2.jsx`, `IdeaDemo3.jsx` — real interactive prototypes
- [ ] `src/sections/Philosophy.jsx` — MANTRAS array with your real principles
- [ ] `src/sections/Skills.jsx` — CATEGORIES with your real skills
- [ ] `src/sections/Contact.jsx` — CONTACT_INFO with real phone and email
- [ ] `src/components/Nav.jsx` — "Your Name" logo text
- [ ] `public/resume.pdf` — upload your real resume PDF
