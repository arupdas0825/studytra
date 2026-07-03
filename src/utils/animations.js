// src/utils/animations.js
// Reusable Framer Motion variants used across the entire app

// ── PAGE TRANSITIONS ──────────────────────────────────────────
export const pageVariants = {
  initial: { opacity: 0, y: 16, filter: 'blur(4px)' },
  animate: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    opacity: 0, y: -8, filter: 'blur(2px)',
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] }
  }
}

// ── STAGGER CONTAINER (parent) ────────────────────────────────
export const staggerContainer = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

export const staggerContainerFast = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.05, delayChildren: 0.05 }
  }
}

// ── CHILD ITEMS (used inside stagger containers) ──────────────
export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
  }
}

export const fadeInScale = {
  initial: { opacity: 0, scale: 0.94 },
  animate: {
    opacity: 1, scale: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
  }
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -24 },
  animate: {
    opacity: 1, x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
  }
}

export const fadeInRight = {
  initial: { opacity: 0, x: 24 },
  animate: {
    opacity: 1, x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
  }
}

// ── HOVER EFFECTS ─────────────────────────────────────────────
export const cardHover = {
  whileHover: {
    y: -8, scale: 1.015,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
  },
  whileTap: { scale: 0.98 }
}

export const buttonHover = {
  whileHover: { y: -2, scale: 1.02 },
  whileTap: { scale: 0.97, y: 0 }
}

export const subtleHover = {
  whileHover: { y: -3 },
  whileTap: { scale: 0.99 }
}

// ── FLOATING ─────────────────────────────────────────────────
export const floatAnimation = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
  }
}

export const floatSlow = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' }
  }
}

// ── GLOW PULSE ────────────────────────────────────────────────
export const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(29, 52, 97, 0.15)',
      '0 0 40px rgba(29, 52, 97, 0.30)',
      '0 0 20px rgba(29, 52, 97, 0.15)',
    ],
    transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
  }
}

export const goldGlowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(184, 146, 42, 0.15)',
      '0 0 40px rgba(184, 146, 42, 0.30)',
      '0 0 20px rgba(184, 146, 42, 0.15)',
    ],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
  }
}

// ── COUNTER ANIMATION (for stats) ────────────────────────────
export const countVariants = {
  initial: { opacity: 0, scale: 0.5 },
  animate: {
    opacity: 1, scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 20 }
  }
}

// ── SKELETON SHIMMER ──────────────────────────────────────────
export const shimmer = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: { duration: 1.8, repeat: Infinity, ease: 'linear' }
  }
}
