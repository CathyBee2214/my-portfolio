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
      setHidden(currentY > lastScrollY.current && currentY > 80)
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
      { threshold: 0.35 }
    )

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className={[
        'nav',
        hidden ? 'nav--hidden' : '',
        scrolled ? 'nav--scrolled' : '',
      ].filter(Boolean).join(' ')}
      role="navigation"
      aria-label="Main navigation"
    >
      <a
        href="#hero"
        className="nav__logo"
        data-cursor="interactive"
        data-cursor-label="home"
      >
        Your Name
      </a>

      <ul className={`nav__links${menuOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map(({ label, id }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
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
        aria-expanded={menuOpen}
        data-cursor="interactive"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}
