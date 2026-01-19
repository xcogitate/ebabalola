"use client"

import { ReactNode } from "react"

interface StickySectionProps {
  children: ReactNode
  index: number
  className?: string
}

export function StickySection({ children, index, className = "" }: StickySectionProps) {
  // Each subsequent section sticks slightly lower to create a stacking card effect
  const topOffset = 64 + (index * 4) // Base 64px (nav height) + 4px per card for visible stacking
  
  return (
    <div
      className={`sticky ${className}`}
      style={{
        top: `${topOffset}px`,
        zIndex: 10 + index,
      }}
    >
      <div className="bg-background shadow-lg border-t border-border/20">
        {children}
      </div>
    </div>
  )
}

interface StickySectionContainerProps {
  children: ReactNode
  className?: string
}

export function StickySectionContainer({ children, className = "" }: StickySectionContainerProps) {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  )
}
