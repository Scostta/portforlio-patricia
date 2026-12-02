'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import type { ReactElement } from 'react'

export function Cursor(): ReactElement {
  const dotRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)
  const pathname = usePathname()

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return
    dot.style.width = '10px'
    dot.style.height = '10px'
    dot.style.backgroundColor = '#6667ab'
    dot.style.border = '0px solid transparent'
  }, [pathname])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    if (!dot) return
    dot.style.opacity = '1'
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }

    const loop = () => {
      if (dot) {
        dot.style.transform = `translate(${posRef.current.x - 5}px, ${posRef.current.y - 5}px)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const resetDot = () => {
      dot.style.width = '10px'
      dot.style.height = '10px'
      dot.style.backgroundColor = '#6667ab'
      dot.style.border = '0px solid transparent'
    }

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button')) {
        dot.style.width = '24px'
        dot.style.height = '24px'
        dot.style.backgroundColor = 'rgba(102, 103, 171, 0.2)'
        dot.style.border = '1.5px solid #6667ab'
      }
    }

    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button')) {
        resetDot()
      }
    }

    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('.lightbox-root')) {
        // After React flushes the modal unmount, re-check what's under the cursor
        setTimeout(() => {
          const el = document.elementFromPoint(posRef.current.x, posRef.current.y)
          if (!el?.closest('a, button')) resetDot()
        }, 0)
      }
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    document.addEventListener('click', onClick)
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(rafRef.current)
      document.documentElement.classList.remove('has-custom-cursor')
      dot.style.opacity = '0'
    }
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: '#6667ab',
        border: '0px solid transparent',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0,
        transition: 'width 0.15s ease, height 0.15s ease, background-color 0.15s ease, border 0.15s ease',
        willChange: 'transform',
      }}
    />
  )
}
