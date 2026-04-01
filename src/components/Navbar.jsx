import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { href: '#skills',   label: 'skills'   },
  { href: '#projects', label: 'projects' },
  { href: '#contact',  label: 'contact'  },
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
        <div className="container">
          {/* Logo */}
          <a href="#" className="navbar-logo" aria-label="Home">
            <span className="prompt">~/</span>
            <span>pranathi</span>
            <span className="logo-cursor" aria-hidden="true" />
          </a>

          {/* Desktop nav links */}
          <ul className={`navbar-links${mobileOpen ? ' mobile-open' : ''}`} role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={closeMenu}>
                  <span style={{ color: 'var(--accent)' }}>./</span>{label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="navbar-cta" onClick={closeMenu}>
                hire me
              </a>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            className={`navbar-toggle${mobileOpen ? ' open' : ''}`}
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  )
}
