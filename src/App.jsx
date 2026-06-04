import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PoolSection from './components/PoolSection'
import GamingSection from './components/GamingSection'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import Menu from './components/Menu'
import Location from './components/Location'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  const skipLoading = () => setLoading(false)

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onSkip={skipLoading} />}
      </AnimatePresence>

      {!loading && (
        <div className="app-wrapper">
          <Navbar />
          <main>
            <Hero />
            <PoolSection />
            <GamingSection />
            <Gallery />
            <Pricing />
            <Menu />
            <Location />
          </main>
          <Footer />
        </div>
      )}
      <Analytics />
    </>
  )
}

export default App
