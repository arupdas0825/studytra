// src/hooks/useScrollAnimation.js
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function useScrollAnimation(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '0px 0px -80px 0px',
    ...options
  })
  return [ref, isInView]
}

export function useScrollAnimationRepeat(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: false,
    margin: '0px 0px -60px 0px',
    ...options
  })
  return [ref, isInView]
}
