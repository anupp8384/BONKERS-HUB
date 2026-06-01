import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  const scrollToPool = (e) => {
    e.preventDefault()
    document.querySelector('#pool')?.scrollIntoView({ behavior: 'smooth' })
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
    }
  }

  return (
    <section className="hero noise-overlay" id="hero">
      {/* Background layers */}
      <div className="hero-bg">
        <div className="hero-bg-gradient" />
        <div className="hero-bg-pattern" />
      </div>

      {/* Floating decorative elements */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      {/* Content */}
      <motion.div
        className="hero-content container"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="hero-pre" variants={fadeUp}>
          Bangalore's Coolest Hangout
        </motion.span>

        <motion.h1 className="hero-title" variants={fadeUp}>
          BONKERS<br />
          <span className="hero-title-accent">HUB</span>
        </motion.h1>

        <motion.p className="hero-subtitle" variants={fadeUp}>
          eat . play . repeat
        </motion.p>

        <motion.div className="hero-ctas" variants={fadeUp}>
          <a href="#pricing" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <span>Book a Table →</span>
          </a>
          <a href="#pool" className="btn btn-ghost" onClick={scrollToPool}>
            Explore the Hub
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
