import { motion } from 'framer-motion'

export const IOS_EASE = [0.22, 1, 0.36, 1]

export const SHEET_SPRING = {
  type: 'spring',
  damping: 28,
  stiffness: 320,
  mass: 0.9,
}

export const TAB_SPRING = {
  type: 'spring',
  damping: 30,
  stiffness: 380,
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: IOS_EASE,
    },
  },
}

export function PageTransition({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: IOS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function DirectionalSlide({ children, direction = 0, className = '' }) {
  const offset = direction === 0 ? 0 : direction > 0 ? 18 : -18
  return (
    <motion.div
      initial={{ opacity: 0, x: offset }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.24, ease: IOS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerList({ children, className = '', as = 'div' }) {
  const Component = as === 'ul' ? motion.ul : motion.div
  return (
    <Component
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </Component>
  )
}

export function StaggerItem({ children, className = '', as = 'div' }) {
  const Component = as === 'li' ? motion.li : motion.div
  return (
    <Component variants={staggerItem} className={className}>
      {children}
    </Component>
  )
}
