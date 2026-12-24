
import { motion } from 'motion/react'
import { siteConfig } from '../data/site'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        padding: '2.5rem 1.5rem',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <div className="flex flex-col items-center md:items-start">
          <motion.span
            whileHover={{ y: -2 }}
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: '1rem',
              color: 'var(--light)',
            }}
          >
            {siteConfig.name}
          </motion.span>

          <span
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.72rem',
              color: 'var(--muted)',
            }}
          >
            Projects and skills
          </span>
        </div>

        <p
          style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '0.72rem',
            color: 'var(--muted)',
          }}
        >
          © 2026 Sajad Bashir Mir
        </p>

      </div>
    </motion.footer>
  )
}
