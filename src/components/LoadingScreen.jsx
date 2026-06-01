import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './LoadingScreen.css'

export default function LoadingScreen({ onSkip }) {
  const [showSkip, setShowSkip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Pool Table Surface */}
      <div className="loading-table">
        <div className="table-felt">
          {/* Corner pockets */}
          <div className="pocket pocket-tl" />
          <div className="pocket pocket-tr" />
          <div className="pocket pocket-bl" />
          <div className="pocket pocket-br" />

          {/* The 8-ball */}
          <div className="eight-ball-container">
            <div className="eight-ball">
              <div className="eight-ball-inner">
                <div className="eight-circle">
                  <span>8</span>
                </div>
              </div>
              <div className="ball-shine" />
            </div>
          </div>

          {/* Trail of other balls that scatter */}
          <div className="scatter-balls">
            <div className="scatter-ball sb-1" />
            <div className="scatter-ball sb-2" />
            <div className="scatter-ball sb-3" />
            <div className="scatter-ball sb-4" />
            <div className="scatter-ball sb-5" />
          </div>
        </div>
      </div>

      {/* Logo reveal */}
      <div className="loading-logo">
        <h1>BONKERS</h1>
        <span className="loading-logo-sub">HUB</span>
      </div>

      {/* Skip button */}
      {showSkip && (
        <button className="skip-btn" onClick={onSkip}>
          Skip →
        </button>
      )}
    </motion.div>
  )
}
