"use client"

import { useEffect, useState, type RefObject } from "react"

export function useTitleScrollFade(ref: RefObject<HTMLElement | null>) {
  const [opacity, setOpacity] = useState(0)
  const [translateY, setTranslateY] = useState(30)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight

      // Calculate when element enters viewport from bottom
      const enterStart = windowHeight
      const enterEnd = windowHeight * 0.6

      // Calculate when element exits viewport from top
      const exitStart = windowHeight * 0.4
      const exitEnd = 0

      if (rect.top >= enterStart) {
        // Element is below viewport
        setOpacity(0)
        setTranslateY(30)
      } else if (rect.top > enterEnd) {
        // Element is entering from bottom
        const progress = (enterStart - rect.top) / (enterStart - enterEnd)
        setOpacity(progress)
        setTranslateY(30 * (1 - progress))
      } else if (rect.top > exitStart) {
        // Element is in view
        setOpacity(1)
        setTranslateY(0)
      } else if (rect.top > exitEnd) {
        // Element is exiting from top
        const progress = (rect.top - exitEnd) / (exitStart - exitEnd)
        setOpacity(progress)
        setTranslateY(-20 * (1 - progress))
      } else {
        // Element is above viewport
        setOpacity(0)
        setTranslateY(-20)
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [ref])

  return { opacity, translateY }
}
