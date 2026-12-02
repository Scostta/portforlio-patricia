'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

type UseCountUpOptions = {
  target: number
  duration?: number
  startOnVisible?: boolean
}

export function useCountUp({ target, duration = 1500, startOnVisible = true }: UseCountUpOptions) {
  // Start at the final value so server HTML (crawlers, link previews, no-JS) shows the real number.
  const [count, setCount] = useState(target)
  const ref = useRef<HTMLElement | null>(null)
  const hasAnimated = useRef(false)

  // Once hydrated, reset to 0 before the first paint so the count-up animation still plays.
  useLayoutEffect(() => {
    if (startOnVisible && !hasAnimated.current) setCount(0)
  }, [startOnVisible])

  useEffect(() => {
    const el = ref.current
    if (!el || !startOnVisible) return

    const animate = () => {
      if (hasAnimated.current) return
      hasAnimated.current = true

      const startTime = performance.now()

      const tick = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        setCount(Math.floor(eased * target))
        if (progress < 1) requestAnimationFrame(tick)
      }

      requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate()
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.2 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [target, duration, startOnVisible])

  return { count, ref }
}
