import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import fc25Menu from '../assets/gaming-fc25-menu.jpeg'
import fc25Screen from '../assets/gaming-fc25-screen.jpeg'
import spidermanScreen from '../assets/gaming-spiderman.jpeg'
import './GamingSection.css'

export default function GamingSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const features = [
    { icon: '▸', text: 'PS4 consoles with latest titles' },
    { icon: '▸', text: 'High-refresh monitors' },
    { icon: '▸', text: 'Controller & headset included' },
    { icon: '▸', text: 'Private pods — no distractions' },
  ]

  const gamingPhotos = [
    { src: fc25Menu, alt: 'PS4 game library with FC25 selected' },
    { src: fc25Screen, alt: 'EA Sports FC25 on the gaming screen' },
    { src: spidermanScreen, alt: 'Spider-Man game on the gaming screen' },
  ]

  return (
    <section className="gaming-section section" id="gaming" ref={sectionRef}>
      {/* Background glow */}
      <div className="gaming-bg-glow" />

      <div className="gaming-inner container">
        {/* Image Grid */}
        <div className="gaming-images">
          {gamingPhotos.map((photo, index) => (
            <motion.div
              key={photo.src}
              className={`gaming-image-card gaming-img-${index + 1}`}
              initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              animate={isInView ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' } : {}}
              transition={{
                duration: 0.8,
                delay: 0.1 + (index + 1) * 0.12,
                ease: [0.23, 1, 0.32, 1]
              }}
            >
              <img src={photo.src} alt={photo.alt} className="game-photo" loading="lazy" />
              <div className="scanline-overlay" />
            </motion.div>
          ))}
        </div>

        {/* Text Column */}
        <div className="gaming-text">
          <motion.h3
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            Game On
          </motion.h3>

          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            POWER UP
          </motion.h2>

          <motion.p
            className="gaming-subtitle"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            4 PS4 Gaming Setups
          </motion.p>

          <motion.ul
            className="gaming-features"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {features.map((f, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="gaming-feature-icon">{f.icon}</span>
                {f.text}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a href="#pricing" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }) }}>
              <span>Book a Gaming Pod</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
