import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Pricing.css'

export default function Pricing() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const cards = [
    {
      icon: '🎱',
      title: 'Small Table',
      price: '100',
      unit: 'per hour',
      features: ['8-Ball Pool', 'Premium slate-bed table', 'Cues & chalk included'],
      highlight: false,
    },
    {
      icon: '🎱',
      title: 'Big Table',
      price: '150',
      unit: 'per hour',
      features: ['8-Ball Pool', 'Tournament size table', 'Perfect for groups'],
      highlight: true,
    },
    {
      icon: '🎯',
      title: 'French Board',
      price: '200',
      unit: 'per hour',
      features: ['Premium French Board', 'Professional equipment', 'Comfortable seating'],
      highlight: false,
    },
    {
      icon: '🎯',
      title: 'English Board',
      price: '250',
      unit: 'per hour',
      features: ['Premium English Board', 'Professional equipment', 'Comfortable seating'],
      highlight: false,
    },
    {
      icon: '🎮',
      title: 'PS4 Gaming (Solo)',
      price: '60',
      unit: 'per hour',
      features: ['1 Player setup', 'Latest game titles', 'Controller & headset'],
      highlight: false,
    },
    {
      icon: '🎮',
      title: 'PS4 Gaming (Duo)',
      price: '100',
      unit: 'per hour',
      features: ['2 Player setup', 'Latest game titles', '2 Controllers included'],
      highlight: false,
    }
  ]

  return (
    <section className="pricing-section section felt-bg noise-overlay" id="pricing" ref={sectionRef}>
      <div className="container">
        <div className="pricing-header">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            Pick Your Game
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            PRICING
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ textAlign: 'center', margin: '0 auto' }}
          >
            Walk in or book ahead — we've got you covered.
          </motion.p>
        </div>

        <div className="pricing-cards">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              className={`pricing-card ${card.highlight ? 'pricing-card-highlight' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + idx * 0.12,
                ease: [0.23, 1, 0.32, 1]
              }}
            >
              {card.highlight && <div className="card-badge">Most Popular</div>}
              <div className="card-icon">{card.icon}</div>
              <h4 className="card-title">{card.title}</h4>
              <div className="card-price">
                <span className="card-price-symbol">₹</span>
                <span className="card-price-value">{card.price}</span>
              </div>
              <span className="card-unit">{card.unit}</span>
              <ul className="card-features">
                {card.features.map((f, i) => (
                  <li key={i}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7L5.5 10.5L12 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <motion.a
                href="https://wa.me/919044481723"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
              >
                <span>Book via WhatsApp</span>
              </motion.a>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="pricing-note"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Contact us on WhatsApp to check availability and ask about group packages.
        </motion.p>
      </div>
    </section>
  )
}
