
import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

const directions = {
  left: { x: -55, y: 0 },
  right: { x: 55, y: 0 },
  top: { x: 0, y: -45 },
  bottom: { x: 0, y: 45 },
  up: { x: 0, y: 35 },
}

export function Reveal({
  children,
  delay = 0,
  duration = 1.3,
  direction = 'up',
  distance,
  className = '',
}) {
  const offset = directions[direction] || directions.up

  const initial = {
    opacity: 0,
    x: distance !== undefined && offset.x !== 0
      ? Math.sign(offset.x) * distance
      : offset.x,
    y: distance !== undefined && offset.y !== 0
      ? Math.sign(offset.y) * distance
      : offset.y,
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration,
        delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  )
}

export function WordReveal({
  text,
  delay = 0,
  stagger = 0.3,
  className = '',
}) {
  const words = text.split(' ')

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      aria-label={text}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="mr-[0.25em] inline-block"
          variants={{
            hidden: {
              opacity: 0,
              y: 16,
              filter: 'blur(4px)',
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: {
                duration: 1,
                ease,
              },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

export function Stagger({
  children,
  className = '',
  delay = 0.25,
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: 0.15,
            staggerChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className = '',
  direction = 'bottom',
  duration = 1.15,
}) {
  const offset = directions[direction] || directions.bottom

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          x: offset.x,
          y: offset.y,
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration,
            ease,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
