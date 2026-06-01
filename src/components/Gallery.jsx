import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Gallery.css'

export default function Gallery() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const photos = [
    { id: 1, size: 'tall', label: 'Lounge' },
    { id: 2, size: 'normal', label: 'Pool Area' },
    { id: 3, size: 'normal', label: 'Snacks' },
    { id: 4, size: 'normal', label: 'Burger' },
    { id: 5, size: 'normal', label: 'Vibe' },
  ]

  return (
    <section className="gallery-section section" id="gallery" ref={sectionRef}>
      <div className="container">
        <div className="gallery-header">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            See For Yourself
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            THE VIBE
          </motion.h2>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              className={`gallery-item gallery-${photo.size}`}
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15 + idx * 0.1,
                ease: [0.23, 1, 0.32, 1]
              }}
            >
              <img src={`/images/gallery-${photo.id}.jpg`} alt={photo.label} className="gallery-photo" />
              <div className="gallery-item-overlay">
                <span className="gallery-item-number">{String(photo.id).padStart(2, '0')}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
