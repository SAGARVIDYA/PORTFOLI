import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function MagicCursor() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobile()

  const auraRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion || isMobile) {
      return
    }

    const aura = auraRef.current
    const ring = ringRef.current
    if (!aura || !ring) {
      return
    }

    const auraX = gsap.quickTo(aura, 'x', { duration: 0.55, ease: 'power3.out' })
    const auraY = gsap.quickTo(aura, 'y', { duration: 0.55, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' })

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return
      }
      aura.style.opacity = '1'
      ring.style.opacity = '1'
      auraX(event.clientX)
      auraY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)

      const target = event.target as HTMLElement | null
      const interactive = target?.closest(
        'a, button, input, textarea, [role="tab"], .glow-card',
      )
      ring.style.transform = interactive
        ? 'translate(-50%, -50%) scale(1.65)'
        : 'translate(-50%, -50%) scale(1)'
      ring.style.borderColor = interactive
        ? 'rgba(243, 213, 122, 0.9)'
        : 'rgba(243, 213, 122, 0.45)'
    }

    const handleLeave = () => {
      aura.style.opacity = '0'
      ring.style.opacity = '0'
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [isMobile, prefersReducedMotion])

  if (prefersReducedMotion || isMobile) {
    return null
  }

  return (
    <>
      {/* Ambient warm champagne-crimson aura following cursor */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(243,213,122,0.11) 0%, rgba(225,29,72,0.08) 40%, transparent 72%)',
        }}
      />

      {/* Crisp metallic gold magnetic cursor ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-6 w-6 rounded-full border border-[#f3d57a]/45 opacity-0 transition-[transform,border-color,opacity] duration-200 will-change-transform"
        style={{ transform: 'translate(-50%, -50%) scale(1)' }}
      />
    </>
  )
}
