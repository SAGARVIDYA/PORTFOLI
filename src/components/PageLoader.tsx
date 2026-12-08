import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { content } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface PageLoaderProps {
  onComplete: () => void
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [progress, setProgress] = useState(() => (prefersReducedMotion ? 100 : 0))
  const [visible, setVisible] = useState(() => !prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete()
      return
    }

    let frameId = 0
    const durationMs = 500
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const ratio = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 100)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [onComplete, prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0406] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="flex w-full max-w-xs flex-col items-center"
          >
            <span className="font-serif-display text-4xl font-extrabold text-[#f3d57a]">
              {content.meta.brandMark}
            </span>

            <p className="mt-3 font-mono text-[11px] font-medium tracking-[0.28em] text-[#d4a23f] uppercase">
              {content.hero.fullName}
            </p>

            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#f3d57a] via-[#ea6b52] to-[#e11d48] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-2.5 font-mono text-xs text-[#f3d57a] tabular-nums">
              {progress}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
