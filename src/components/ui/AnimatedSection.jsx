// src/components/ui/AnimatedSection.jsx
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { fadeInUp, staggerContainer } from '../../utils/animations'

export function AnimatedSection({ children, className, style, delay = 0 }) {
  const [ref, isInView] = useScrollAnimation()
  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      initial="initial"
      animate={isInView ? 'animate' : 'initial'}
      transition={{ delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export function StaggerSection({ children, className, style }) {
  const [ref, isInView] = useScrollAnimation()
  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="initial"
      animate={isInView ? 'animate' : 'initial'}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, style }) {
  return (
    <motion.div variants={fadeInUp} className={className} style={style}>
      {children}
    </motion.div>
  )
}
