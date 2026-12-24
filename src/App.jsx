
import { useEffect } from 'react'
import { motion } from 'motion/react'
import './index.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Experience from "./components/Experience";

import { siteConfig } from './data/site'

function App() {
  useEffect(() => {
    document.title = siteConfig.title

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    )

    if (metaDescription) {
      metaDescription.setAttribute('content', siteConfig.description)
    }
  }, [])

  return (
    <>
      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <About />
        <Skills />
        <Experience/>
        <Projects />
        <Achievements />
        <Contact />
      </motion.main>

      <Footer />
    </>
  )
}

export default App
