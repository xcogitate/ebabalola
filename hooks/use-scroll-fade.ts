"use client"

import { useState, useEffect, type RefObject } from "react"

export function useScrollFade(ref: RefObject<HTMLElement | null>) {
  const [opacity, setOpacity] = useState(1)
  const [translateY, setTranslateY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight

      // Calculate visibility based on element position
      // Fade out when scrolling up (element going above viewport)
      // Fade in when element is in viewport

      if (rect.top < 0) {
        // Element is above viewport - fade based on how much is hidden
        const hiddenRatio = Math.min(Math.abs(rect.top) / rect.height, 1)
        setOpacity(1 - hiddenRatio * 0.8)
        setTranslateY(-hiddenRatio * 30)
      } else if (rect.top > windowHeight) {
        // Element is below viewport - start faded
        setOpacity(0.3)
        setTranslateY(30)
      } else {
        // Element is in viewport - calculate fade in
        const visibleRatio = 1 - rect.top / windowHeight
        const clampedRatio = Math.max(0, Math.min(visibleRatio, 1))
        setOpacity(0.3 + clampedRatio * 0.7)
        setTranslateY(30 - clampedRatio * 30)
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [ref])

  return { opacity, translateY }
}
