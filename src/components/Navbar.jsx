import { useState, useEffect } from 'react'
import bonkersLogo from '../assets/bonkers-logo-circle.jpeg'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Pool Tables', href: '#pool' },
    { label: 'Gaming', href: '#gaming' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Menu', href: '#menu' },
    { label: 'Location', href: '#location' },
  ]

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} id="navbar">
      <div className="navbar-inner container">
        <a href="#hero" className="navbar-logo" onClick={(e) => scrollTo(e, '#hero')}>
          <span className="logo-badge">
            <img src={bonkersLogo} alt="Bonkers Hub" className="logo-image" />
          </span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={(e) => scrollTo(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav-cta-mobile">
            <a href="#pricing" className="btn btn-primary" onClick={(e) => scrollTo(e, '#pricing')}>
              <span>Book Now</span>
            </a>
          </li>
        </ul>

        <a href="#pricing" className="btn btn-primary nav-cta-desktop" onClick={(e) => scrollTo(e, '#pricing')}>
          <span>Book Now</span>
        </a>

        <button
          className={`hamburger ${menuOpen ? 'hamburger-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
