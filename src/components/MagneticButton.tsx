import gsap from 'gsap'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface MagneticButtonProps {
  href: string
  children: ReactNode
  className?: string
  download?: string
  strength?: number
}

export function MagneticButton({
  href,
  children,
  className = '',
  download,
  strength = 0.35,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const element = buttonRef.current
    const inner = contentRef.current
    if (!element || !inner || prefersReducedMotion) {
      return
    }

    const xTo = gsap.quickTo(element, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    })
    const yTo = gsap.quickTo(element, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    })
    const innerXTo = gsap.quickTo(inner, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    })
    const innerYTo = gsap.quickTo(inner, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    })

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return
      }
      const rect = element.getBoundingClientRect()
      const relX = event.clientX - (rect.left + rect.width / 2)
      const relY = event.clientY - (rect.top + rect.height / 2)
      xTo(relX * strength)
      yTo(relY * strength)
      innerXTo(relX * (strength * 0.45))
      innerYTo(relY * (strength * 0.45))
    }

    const handlePointerLeave = () => {
      xTo(0)
      yTo(0)
      innerXTo(0)
      innerYTo(0)
    }

    element.addEventListener('pointermove', handlePointerMove)
    element.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      element.removeEventListener('pointermove', handlePointerMove)
      element.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [prefersReducedMotion, strength])

  return (
    <a
      ref={buttonRef}
      href={href}
      download={download}
      className={`will-change-transform ${className}`}
    >
      <span
        ref={contentRef}
        className="inline-flex items-center gap-2 will-change-transform"
      >
        {children}
      </span>
    </a>
  )
}
