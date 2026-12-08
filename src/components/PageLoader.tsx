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
    const durationMs = 550
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const ratio = Math.min(1, elapsed / durationMs)
      // Ease-out curve for crisp progress feel
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 120)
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
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="flex w-full max-w-xs flex-col items-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 font-heading text-lg font-bold text-cyan-300 shadow-[0_0_32px_-6px_rgba(34,211,238,0.55)]">
              {content.meta.brandMark}
            </div>

            <p className="mt-4 font-heading text-sm font-medium tracking-wider text-slate-300 uppercase">
              {content.hero.name}
            </p>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-2.5 font-mono text-xs text-cyan-300 tabular-nums">
              {progress}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
