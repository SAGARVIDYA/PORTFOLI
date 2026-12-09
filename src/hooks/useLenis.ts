import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

let activeLenis: Lenis | null = null

/**
 * Smoothly scrolls to an in-page section anchor while clearing the sticky navbar.
 */
export function scrollToSection(href: string): void {
  const hash = href.startsWith('#') ? href : `#${href}`
  const isTop = hash === '#top' || hash === '#'
  const target = isTop ? null : document.querySelector<HTMLElement>(hash)

  if (!isTop && !target) {
    return
  }

  const targetY = isTop
    ? 0
    : Math.max(
        0,
        (target?.getBoundingClientRect().top ?? 0) + window.scrollY - 72,
      )

  if (activeLenis) {
    activeLenis.scrollTo(targetY, {
      duration: 0.85,
      force: true,
    })
  } else {
    window.scrollTo({
      top: targetY,
      behavior: 'auto',
    })
  }

  const nextUrl = isTop
    ? `${window.location.pathname}${window.location.search}`
    : hash
  if (`${window.location.pathname}${window.location.search}` !== nextUrl && window.location.hash !== hash) {
    window.history.replaceState(null, '', nextUrl)
  } else if (isTop && window.location.hash) {
    window.history.replaceState(null, '', nextUrl)
  }
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP's ticker and ScrollTrigger.
 * Automatically disables smooth inertia when the user prefers reduced motion.
 */
export function useLenis(): void {
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      activeLenis = null
      return
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    activeLenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      if (activeLenis === lenis) {
        activeLenis = null
      }
      gsap.ticker.remove(tick)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
    }
  }, [prefersReducedMotion])
}
