
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { siteConfig } from '../data/site'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [pendingSection, setPendingSection] = useState(null)

  const navRef = useRef(null)

  // Scroll only after the mobile menu has completely closed
  const scrollToSection = (sectionId) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const section = document.getElementById(sectionId)

        if (!section) return

        const navHeight = navRef.current?.offsetHeight || 0

        const sectionTop =
          section.getBoundingClientRect().top + window.scrollY

        window.scrollTo({
          top: Math.max(0, sectionTop - navHeight - 12),
          behavior: 'smooth',
        })

        setActive(sectionId)
      })
    })
  }

  const handleNavigation = (event, href) => {
    event.preventDefault()

    const sectionId = href.replace('#', '')

    if (menuOpen) {
      setPendingSection(sectionId)
      setMenuOpen(false)
    } else {
      scrollToSection(sectionId)
    }
  }

  // Called after mobile menu finishes closing
  const handleMenuExitComplete = () => {
    if (pendingSection) {
      scrollToSection(pendingSection)
      setPendingSection(null)
    }
  }

  // Update navbar appearance and active section
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const sections = [
        'about',
        'skills',
        'experience',
        'projects',
        'achievements',
        'contact',
      ]

      let currentSection = ''

      for (const id of sections) {
        const section = document.getElementById(id)

        if (!section) continue

        const rect = section.getBoundingClientRect()

        if (rect.top <= 160 && rect.bottom > 160) {
          currentSection = id
          break
        }
      }

      if (currentSection) {
        setActive(currentSection)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="sticky top-0 z-50 w-full transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(244,247,248,0.94)'
          : 'rgba(244,247,248,0.82)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border)',
        boxShadow: scrolled
          ? '0 8px 24px rgba(15, 23, 42, 0.06)'
          : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(event) => handleNavigation(event, '#home')}
          className="flex flex-col"
          style={{ textDecoration: 'none' }}
          whileHover={{ y: -2 }}
        >
          <span
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: '1.05rem',
              color: 'var(--light)',
            }}
          >
            {siteConfig.name}
          </span>

          <span
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.66rem',
              color: 'var(--muted)',
            }}
          >
            Software Engineer
          </span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavigation(event, item.href)}
              className={`nav-link ${
                active === item.href.replace('#', '') ? 'active' : ''
              }`}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{ color: 'var(--soft)' }}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          whileTap={{ scale: 0.9 }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence
        initial={false}
        onExitComplete={handleMenuExitComplete}
      >
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden"
            style={{
              background: 'rgba(244,247,248,0.98)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div className="px-6 pb-6 pt-2 flex flex-col gap-5">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className={`nav-link text-base ${
                    active === item.href.replace('#', '') ? 'active' : ''
                  }`}
                  onClick={(event) =>
                    handleNavigation(event, item.href)
                  }
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
