import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences',  href: '#experiences' },
  { label: 'Peaks',        href: '#peaks' },
  { label: 'Culture',      href: '#culture' },
  { label: 'Gallery',      href: '#gallery' },
  { label: 'Plan Trip',    href: '#plan' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container">
          <div className="navbar__inner">

            <a href="/" className="navbar__logo">
              <div className="navbar__logo-icon">
                {
                  
                  <img src="/images/logo.png" alt="DiscoverGB" />
                }
                🏔
              </div>
              <div>
                <span className="navbar__logo-name">DiscoverGB</span>
                <span className="navbar__logo-tagline">Gilgit · Baltistan</span>
              </div>
            </a>

            <ul className="navbar__nav">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>

            <div className="navbar__actions">
              <a href="#plan" className="btn btn-ghost-white" style={{ padding: '9px 18px', fontSize: '13px' }}>
                Plan Trip
              </a>
              <a href="#plan" className="btn btn-primary" style={{ padding: '9px 18px', fontSize: '13px' }}>
                Book Now
              </a>
            </div>

            <button
              className="navbar__toggle"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen
                  ? <><line x1="4" y1="4" x2="18" y2="18" /><line x1="18" y1="4" x2="4" y2="18" /></>
                  : <><line x1="3" y1="6" x2="19" y2="6" /><line x1="3" y1="11" x2="19" y2="11" /><line x1="3" y1="16" x2="19" y2="16" /></>
                }
              </svg>
            </button>

          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}>
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <div className="mobile-nav__footer">
          <a href="#plan" className="btn btn-ghost-white" onClick={() => setMenuOpen(false)}>Plan Trip</a>
          <a href="#plan" className="btn btn-primary"     onClick={() => setMenuOpen(false)}>Book Now</a>
        </div>
      </div>
    </>
  )
}
