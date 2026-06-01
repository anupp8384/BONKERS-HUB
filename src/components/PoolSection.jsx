import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './PoolSection.css'

export default function PoolSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const features = [
    { icon: '◆', text: 'Premium slate-bed pool tables' },
    { icon: '◆', text: 'Cues, chalk, and triangle always ready' },
    { icon: '◆', text: 'Hourly and per-game pricing' },
    { icon: '◆', text: 'Group bookings available' },
  ]

  return (
    <section className="pool-section section felt-bg noise-overlay" id="pool" ref={sectionRef}>
      <div className="pool-inner container">
        {/* Text Column */}
        <div className="pool-text">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            What We've Got
          </motion.h3>

          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            RACK 'EM UP
          </motion.h2>

          <motion.p
            className="pool-subtitle"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            4 Full-Size Pool Tables
          </motion.p>

          <motion.ul
            className="pool-features"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {features.map((f, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="feature-icon">{f.icon}</span>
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
              <span>Reserve a Pool Table</span>
            </a>
          </motion.div>
        </div>

        {/* Image Column */}
        <div className="pool-images">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className={`pool-image-card pool-image-${i}`}
              initial={{ opacity: 0, x: 80, rotate: 3 }}
              animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.2 + i * 0.15,
                ease: [0.23, 1, 0.32, 1]
              }}
            >
              <img src={`/images/pool-${i}.jpg`} alt={`Pool Table ${i}`} className="pool-photo" />
              <div className="pool-image-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
