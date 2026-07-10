'use client'

import { type CSSProperties, type ReactNode } from 'react'
import { useReveal } from '@/lib/hooks/use-reveal'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Delay in ms — useful for staggering siblings. */
  delay?: number
  /** Transition duration in ms. */
  duration?: number
  /** Vertical offset in px to translate from. */
  y?: number
  /** IntersectionObserver threshold (0–1). */
  amount?: number
}

/**
 * Reveal — fades and slides its children into view the first time
 * it enters the viewport. Once-only, no animation library.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 700,
  y = 24,
  amount = 0.15,
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: amount })

  const style: CSSProperties = {
    transitionProperty: 'opacity, transform',
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
    opacity: isVisible ? 1 : 0,
    willChange: 'opacity, transform',
  }

  return (
    <div ref={ref} style={style} className={className} data-reveal={isVisible ? 'shown' : 'hidden'}>
      {children}
    </div>
  )
}
