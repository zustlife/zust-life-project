import { useEffect, useRef, useState } from 'react'

/**
 * Observes when an element enters the viewport for scroll-triggered animations.
 * Respects `prefers-reduced-motion` by defaulting to visible immediately.
 */
export function useInView<T extends HTMLElement = HTMLElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null)
  const [isInView, setIsInView] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (isInView) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isInView, threshold])

  return { ref, isInView }
}
