import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

gsap.registerPlugin(useGSAP)

/** Application defaults, in seconds / CSS pixels; not Figma motion tokens. */
export const motion = {
  duration: {
    fast: 0.15,
    normal: 0.25,
    slow: 0.4,
  },
  ease: {
    enter: 'power2.out',
    exit: 'power2.in',
    move: 'power2.inOut',
  },
  offset: 8,
  stagger: 0.04,
  media: {
    noPreference: '(prefers-reduced-motion: no-preference)',
    reduce: '(prefers-reduced-motion: reduce)',
  },
} as const

export { gsap, useGSAP }
