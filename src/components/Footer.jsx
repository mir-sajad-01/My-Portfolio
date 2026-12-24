import { motion } from 'motion/react'
import { siteConfig } from '../data/site'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="px-4 py-5 sm:px-6"
      style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-row items-center justify-between gap-3">
        <span
          className="truncate"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '0.85rem',
            color: 'var(--light)',
          }}
        >
          {siteConfig.name}
        </span>

        <p
          className="shrink-0 text-right"
          style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '0.65rem',
            color: 'var(--muted)',
          }}
        >
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </motion.footer>
  )
}