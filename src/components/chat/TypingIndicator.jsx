import { motion } from 'framer-motion'

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -5, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'flex-end' }}
    >
      {/* AI Avatar */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
        style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'var(--gradient-main, linear-gradient(135deg, #1d3461 0%, #2d5498 100%))',
          flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 800, fontSize: '0.74rem',
          boxShadow: '0 4px 12px rgba(29,52,97,0.25)',
        }}
      >
        AI
      </motion.div>

      {/* Animated bubble */}
      <div style={{
        background: 'white',
        border: '1px solid rgba(26,20,8,0.08)',
        borderRadius: '18px 18px 18px 4px',
        padding: '14px 18px',
        boxShadow: '0 2px 12px rgba(15,23,42,0.06)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#b8922a',
            }}
            animate={{
              y: [0, -6, 0],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.18,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}