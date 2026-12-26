'use client'

import { useEffect, useRef } from 'react'
import { useFinePointerEnabled } from '@/lib/webgl-support'

export function AmbientCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const active = useFinePointerEnabled()

  useEffect(() => {
    if (!active) return

    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let interactive = false
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      const el = e.target as HTMLElement | null
      interactive = Boolean(
        el?.closest('a, button, [role="button"], input, textarea, select, [data-interactive]')
      )
    }

    const onMouseLeave = () => {
      targetX = -100
      targetY = -100
    }

    const loop = () => {
      currentX += (targetX - currentX) * 0.16
      currentY += (targetY - currentY) * 0.16
      const el = ringRef.current
      if (el) {
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${interactive ? 1.65 : 1})`
        el.style.borderColor = interactive
          ? 'rgba(82, 110, 245, 0.8)'
          : 'rgba(23, 44, 72, 0.28)'
        el.style.backgroundColor = interactive
          ? 'rgba(201, 243, 106, 0.22)'
          : 'transparent'
      }
      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    rafId = window.requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [active])

  if (!active) return null

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[115] h-7 w-7 rounded-full border border-[#172C48]/30 transition-[border-color,background-color] duration-200 will-change-transform"
    />
  )
}
