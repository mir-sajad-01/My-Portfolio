
import { MapPin, Zap } from 'lucide-react'
import { motion } from 'motion/react'
import { siteConfig } from '../data/site'
import { Reveal, Stagger, StaggerItem } from './Reveal'

const strengths = [
  {
    title: 'Product Development',
    desc: 'Translating business requirements into application workflows, features, and intuitive user experiences.',
  },
  {
    title: 'AI Integration',
    desc: 'Exploring AI-powered solutions through Gemini API, Hugging Face, and machine learning models.',
  },
  {
    title: 'Engineering Fundamentals',
    desc: 'Qualified GATE CSE 2026, with a strong understanding of algorithms, object-oriented programming, and database concepts.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-24"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr] items-start">

          {/* Profile Card */}
          <Reveal direction="left">
            <motion.div
              className="glass-card p-7 h-full"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <p className="section-label mb-4">Profile</p>

              <h3
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: 'var(--light)',
                  lineHeight: 1.2,
                  marginBottom: '1rem',
                }}
              >
                Software engineer focused on building meaningful digital products.
              </h3>

              <p
                style={{
                  color: 'var(--soft)',
                  lineHeight: 1.8,
                  fontSize: '0.95rem',
                  marginBottom: '1.5rem',
                }}
              >
                A Computer Science graduate with professional experience
                contributing to real-world software products and collaborative
                development projects.
              </p>

              <div className="space-y-3">
                {[
                  { icon: <MapPin size={16} />, text: siteConfig.location },
                  { icon: <Zap size={16} />, text: siteConfig.availability },
                ].map(({ icon, text }) => (
                  <motion.div
                    key={text}
                    className="meta-chip"
                    style={{
                      width: '100%',
                      justifyContent: 'flex-start',
                      borderRadius: 12,
                      padding: '0.75rem 0.9rem',
                    }}
                    whileHover={{ x: 5 }}
                  >
                    <span style={{ color: 'var(--cyan)' }}>{icon}</span>
                    <span
                      style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: '0.9rem',
                      }}
                    >
                      {text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Reveal>

          {/* About Content */}
          <div>
            <Reveal direction="right">
              <p className="section-label mb-3">About</p>

              <h2
                className="mb-6"
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
                  fontWeight: 700,
                  color: 'var(--light)',
                  lineHeight: 1.15,
                }}
              >
                Turning ideas into functional, scalable web applications.
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p
                style={{
                  color: 'var(--soft)',
                  lineHeight: 1.85,
                  marginBottom: '1rem',
                  fontSize: '0.97rem',
                }}
              >
                I graduated in Computer Science from the Islamic University
                of Science and Technology (IUST) and currently work as a
                Software Development Intern at Bramhi Technologies. I
                contribute to a SaaS-based transportation management platform,
                working on application architecture, feature development,
                database design, and API integration.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p
                style={{
                  color: 'var(--soft)',
                  lineHeight: 1.85,
                  marginBottom: '1.75rem',
                  fontSize: '0.97rem',
                }}
              >
                My interests extend beyond conventional web development to
                AI-powered applications and solving practical engineering
                problems. I enjoy understanding how systems work, exploring
                new technologies, and turning ideas into reliable software
                solutions.
              </p>
            </Reveal>

            {/* Strengths */}
            <Stagger className="grid gap-4 md:grid-cols-3" delay={0.13}>
              {strengths.map(item => (
                <StaggerItem key={item.title}>
                  <motion.div
                    className="stat-card h-full"
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.25 },
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'Syne, sans-serif',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: 'var(--light)',
                        marginBottom: '0.6rem',
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--soft)',
                        lineHeight: 1.65,
                      }}
                    >
                      {item.desc}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>

          </div>
        </div>
      </div>
    </section>
  )
}
