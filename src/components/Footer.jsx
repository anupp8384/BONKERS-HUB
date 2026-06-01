import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Footer.css'

export default function Footer() {
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: '-50px' })

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'Pool Tables', href: '#pool' },
    { label: 'Gaming', href: '#gaming' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
  ]

  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.footer
      className="footer"
      ref={footerRef}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div className="footer-inner container">
        {/* Top Row */}
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#hero" className="footer-logo" onClick={(e) => scrollTo(e, '#hero')}>
              <span className="footer-logo-main">BONKERS</span>
              <span className="footer-logo-sub">HUB</span>
            </a>
            <p className="footer-tagline">Rack Up. Power Up. Show Up.</p>
          </div>

          <nav className="footer-nav">
            <h5>Quick Links</h5>
            <ul>
              {links.map(link => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => scrollTo(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social">
            <h5>Connect</h5>
            <div className="social-icons">
              <a href="https://www.instagram.com/bonkers_hub_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://wa.me/919044481723" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.114 1.519 5.845L0 24l6.335-1.652A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.97 0-3.837-.528-5.445-1.487l-.39-.232-3.757.98.996-3.648-.256-.408A9.68 9.68 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom Row */}
        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 Bonkers Hub. All rights reserved.</p>
          <p className="footer-credit">
            Built with 🎱 by <a href="https://isolexilabs.com" target="_blank" rel="noopener noreferrer">Isolexilabs</a>
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
