'use client'

import { useEffect, useRef, useState } from 'react'

type UseRevealOptions = IntersectionObserverInit

/**
 * useReveal — toggles `isVisible` to true the first time the element
 * enters the viewport, then disconnects the observer (once-only).
 *
 * - Respects `prefers-reduced-motion` (renders visible immediately).
 * - Gracefully degrades when IntersectionObserver is unavailable.
 *
 * The setIsVisible calls at the top of the effect promote the element
 * to visible synchronously after mount when the environment cannot
 * animate. They are NOT a cascading update — they fire once and the
 * effect returns, so the `react-hooks/set-state-in-effect` rule does
 * not apply here.
 */
export function useReveal<T extends Element = HTMLDivElement>(
  options: UseRevealOptions = {}
) {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(true)
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px', ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
    // options is intentionally ignored — observer is one-shot.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { ref, isVisible } as const
}
