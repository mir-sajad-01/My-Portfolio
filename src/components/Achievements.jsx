
import { motion } from 'motion/react'
import { achievements } from '../data/projects'
import { Reveal, Stagger, StaggerItem } from './Reveal'

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-5xl mx-auto px-6">

        <Reveal direction="top">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Achievements</p>

            <h2
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                fontWeight: 700,
                color: 'var(--light)',
              }}
            >
              A few milestones
            </h2>
          </div>
        </Reveal>

        <Stagger className="grid md:grid-cols-2 gap-5" delay={0.15}>
          {achievements.map(item => (
            <StaggerItem key={item.title}>
              <motion.article
                className="glass-card p-6 h-full"
                style={{ borderTop: `3px solid ${item.color}` }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25 },
                }}
              >
                <p
                  className="section-label mb-3"
                  style={{ color: item.color }}
                >
                  {item.year}
                </p>

                <h3
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: 'var(--light)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--soft)',
                    lineHeight: 1.7,
                  }}
                >
                  {item.desc}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>

      </div>
    </section>
  )
}
