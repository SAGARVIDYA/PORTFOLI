import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Maximize2, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ProjectAudioPlayer } from './ProjectAudioPlayer'
import { type ProjectItem } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface ProjectCardProps {
  project: ProjectItem
  position: 'left' | 'center' | 'right' | 'hidden'
  onSelect: () => void
  onOpenLightbox: (project: ProjectItem) => void
  onAudioPlayChange?: (playing: boolean) => void
}

const accentGlowStyles: Record<
  ProjectItem['theme'],
  { borderGlow: string; frameGlow: string; badge: string }
> = {
  gold: {
    borderGlow: 'rgba(243, 213, 122, 0.36)',
    frameGlow: '0 0 32px -8px rgba(243, 213, 122, 0.42)',
    badge: 'border-[#f3d57a]/55 bg-[#2a1a05]/85 text-[#f3d57a]',
  },
  crimson: {
    borderGlow: 'rgba(225, 29, 72, 0.36)',
    frameGlow: '0 0 32px -8px rgba(225, 29, 72, 0.42)',
    badge: 'border-[#e11d48]/55 bg-[#2d0712]/85 text-[#fecdd3]',
  },
  amber: {
    borderGlow: 'rgba(245, 158, 11, 0.34)',
    frameGlow: '0 0 32px -8px rgba(245, 158, 11, 0.38)',
    badge: 'border-[#f59e0b]/55 bg-[#2c1504]/85 text-[#fde68a]',
  },
  burgundy: {
    borderGlow: 'rgba(190, 18, 60, 0.34)',
    frameGlow: '0 0 32px -8px rgba(190, 18, 60, 0.38)',
    badge: 'border-[#be123c]/55 bg-[#23060e]/85 text-[#fda4af]',
  },
}

export function ProjectCard({
  project,
  position,
  onSelect,
  onOpenLightbox,
  onAudioPlayChange,
}: ProjectCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const hoverTimerRef = useRef<number | null>(null)

  // Cap live 3D pointer tilt strictly to ±8 degrees so screenshots stay crisp & readable
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 22,
  })
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 22,
  })

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current)
      }
    }
  }, [])

  if (position === 'hidden') {
    return null
  }

  const isCenter = position === 'center'
  const isFeatured = Boolean(project.featured)
  const accent = accentGlowStyles[project.theme]
  const imageFailed = Boolean(project.image) && failedSrc === project.image
  const hasValidImage = Boolean(project.image) && !imageFailed

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !isCenter || event.pointerType === 'touch') {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleCardPointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const startHoverLightboxDwell = () => {
    if (!isCenter || !hasValidImage) {
      return
    }
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
    }
    hoverTimerRef.current = window.setTimeout(() => {
      onOpenLightbox(project)
      hoverTimerRef.current = null
    }, 550)
  }

  const cancelHoverLightboxDwell = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  return (
    <motion.article
      layout
      onClick={isCenter ? undefined : onSelect}
      onPointerMove={handleCardPointerMove}
      onPointerLeave={handleCardPointerLeave}
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{
        opacity: isCenter ? 1 : 0.84,
        scale: isCenter ? 1 : 0.9,
        y: isCenter ? 0 : 8,
        rotateY: isCenter ? 0 : position === 'left' ? 8 : -8,
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : isCenter
            ? { y: -6 }
            : { opacity: 1, scale: 0.94 }
      }
      transition={{
        type: 'spring',
        stiffness: 230,
        damping: 22,
      }}
      style={
        isCenter && !prefersReducedMotion
          ? {
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }
          : { transformStyle: 'preserve-3d' }
      }
      className={`glow-card group w-full overflow-hidden rounded-3xl border bg-[#120408] ${
        isFeatured
          ? 'max-w-[400px] sm:max-w-[430px]'
          : 'max-w-[330px] sm:max-w-[350px]'
      } ${
        isCenter
          ? 'glow-active-project z-20 border-[#f3d57a]/70'
          : 'z-10 hidden cursor-pointer border-[#d4a23f]/30 md:block'
      }`}
    >
      {/* Screenshot Frame or Designed Fallback */}
      <div className="p-3 pb-0">
        {hasValidImage ? (
          <div
            role="button"
            tabIndex={isCenter ? 0 : -1}
            aria-label={`Open full-screen preview of ${project.title}`}
            onClick={(event) => {
              if (!isCenter) {
                return
              }
              event.stopPropagation()
              cancelHoverLightboxDwell()
              onOpenLightbox(project)
            }}
            onKeyDown={(event) => {
              if (isCenter && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault()
                onOpenLightbox(project)
              }
            }}
            onMouseEnter={startHoverLightboxDwell}
            onMouseLeave={cancelHoverLightboxDwell}
            style={{
              boxShadow: accent.frameGlow,
              borderColor: 'rgba(255, 255, 255, 0.15)',
            }}
            className={`relative cursor-zoom-in overflow-hidden rounded-2xl border bg-[#0a0406] ${
              isFeatured ? 'h-56 sm:h-64' : 'h-48 sm:h-52'
            }`}
          >
            <motion.div
              key={`${project.id}-${position}`}
              initial={
                prefersReducedMotion
                  ? false
                  : isCenter
                    ? { clipPath: 'inset(0 100% 0 0)', scale: 1.15 }
                    : { opacity: 0.75, scale: 1.06 }
              }
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                onError={() => setFailedSrc(project.image ?? null)}
                style={{ filter: 'brightness(1.1) contrast(1.05)' }}
                className="h-full w-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-105"
              />
            </motion.div>

            {/* Sudden golden flash overlay when becoming active */}
            {!prefersReducedMotion && isCenter && (
              <motion.div
                key={`flash-${project.id}`}
                aria-hidden="true"
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#f3d57a]/40 via-white/20 to-[#e11d48]/30 mix-blend-screen"
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#120408]/90 to-transparent"
            />

            {/* Featured + Year badges */}
            <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
              {isFeatured ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#f3d57a]/70 bg-[#1a0904]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#f3d57a] backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  Featured
                </span>
              ) : (
                <span />
              )}

              <span className="rounded-full border border-white/15 bg-[#0a0406]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f3d57a] backdrop-blur-md">
                {project.year}
              </span>
            </div>

            {isCenter && (
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0a0406]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-90 backdrop-blur-md transition group-hover:opacity-100">
                <Maximize2 className="h-3 w-3 text-[#f3d57a]" />
                Expand
              </span>
            )}
          </div>
        ) : (
          /* Designed Fallback when image is missing or fails to load — never an empty box */
          <div
            style={{
              boxShadow: accent.frameGlow,
              borderColor: 'rgba(255, 255, 255, 0.15)',
            }}
            className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br from-[#210912] via-[#13050a] to-[#0a0406] p-5 ${
              isFeatured ? 'h-56 sm:h-64' : 'h-48 sm:h-52'
            }`}
          >
            <div
              aria-hidden="true"
              className="bg-perspective-floor pointer-events-none absolute inset-0 opacity-35"
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${accent.badge}`}
              >
                {project.category}
              </span>
              <span className="rounded-full border border-white/15 bg-[#0a0406]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f3d57a]">
                {project.year}
              </span>
            </div>

            <div className="relative z-10">
              <p className="font-serif-display text-2xl font-bold text-white">
                {project.title}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#f5ece6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Details Panel */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h3
            className={`font-serif-display font-bold text-white ${
              isFeatured ? 'text-2xl sm:text-[1.65rem]' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </h3>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[#d9c8c3]">
          {project.shortSubtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#d4a23f]/35 bg-[#1c080e] px-2.5 py-0.5 text-[11px] font-medium text-[#f5ece6]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Compact Audio Player for Dream Fitness when centered */}
        {isCenter && project.audioSample && (
          <ProjectAudioPlayer
            src={project.audioSample}
            samples={project.audioSamples}
            onPlayStateChange={onAudioPlayChange}
          />
        )}
      </div>
    </motion.article>
  )
}
