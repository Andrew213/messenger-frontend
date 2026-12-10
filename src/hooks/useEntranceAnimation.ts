import { useRef } from 'react'
import { gsap, motion, useGSAP } from '../lib/gsap'

/** Opt-in entrance animation. Leaves the element visible when motion is reduced. */
export function useEntranceAnimation<T extends HTMLElement>() {
  const scope = useRef<T>(null)

  useGSAP(() => {
    const element = scope.current
    if (!element) return

    const media = gsap.matchMedia()

    media.add(motion.media.noPreference, () => {
      gsap.from(element, {
        opacity: 0,
        y: motion.offset,
        duration: motion.duration.normal,
        ease: motion.ease.enter,
      })
    })

    // Reverts tweens and removes media-query listeners, including in StrictMode.
    return () => media.revert()
  }, { scope })

  return scope
}
