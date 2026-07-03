// src/components/ui/PageWrapper.jsx
// Wrap every page root element with this for animated transitions
import { motion } from 'framer-motion'
import { pageVariants } from '../../utils/animations'

export default function PageWrapper({ children, style }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={style}
    >
      {children}
    </motion.div>
  )
}
