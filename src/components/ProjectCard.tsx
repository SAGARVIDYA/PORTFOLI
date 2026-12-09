import { motion } from 'framer-motion'
import { Cpu, Layers, Sparkles, Terminal } from 'lucide-react'
import { type ProjectItem } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface ProjectCardProps {
  project: ProjectItem
  position: 'left' | 'center' | 'right' | 'hidden'
  onSelect: () => void
}

const topThemeStyles: Record<
  ProjectItem['theme'],
  { gradient: string; accentPill: string; Icon: typeof Cpu }
> = {
  gold: {
    gradient: 'from-[#f3d57a] via-[#d4a23f] to-[#b57c1c]',
    accentPill: 'bg-[#1a0a04]/45',
    Icon: Sparkles,
  },
  crimson: {
    gradient: 'from-[#e11d48] via-[#be123c] to-[#881337]',
    accentPill: 'bg-[#2a040e]/50',
    Icon: Terminal,
  },
  amber: {
    gradient: 'from-[#f59e0b] via-[#ea580c] to-[#be123c]',
    accentPill: 'bg-[#2b0b04]/45',
    Icon: Layers,
  },
  burgundy: {
    gradient: 'from-[#be123c] via-[#9f1239] to-[#4c0519]',
    accentPill: 'bg-[#1a040a]/55',
    Icon: Cpu,
  },
}

export function ProjectCard({ project, position, onSelect }: ProjectCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion()

  if (position === 'hidden') {
    return null
  }

  const theme = topThemeStyles[project.theme]
  const Icon = theme.Icon
  const isCenter = position === 'center'

  return (
    <motion.article
      layout
      onClick={isCenter ? undefined : onSelect}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{
        opacity: isCenter ? 1 : 0.82,
        scale: isCenter ? 1 : 0.88,
        y: isCenter ? 0 : 8,
        rotateY: isCenter ? 0 : position === 'left' ? 16 : -16,
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : isCenter
            ? { y: -8, scale: 1.02 }
            : { opacity: 1, scale: 0.92 }
      }
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 22,
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className={`glow-card group w-full max-w-[340px] overflow-hidden rounded-3xl border bg-[#120408] ${
        isCenter
          ? 'glow-active-project z-20 border-[#f3d57a]/70'
          : 'z-10 hidden cursor-pointer border-[#d4a23f]/30 md:block'
      }`}
    >
      {/* Top Preview Frame: Real Screenshot with sudden shutter-snap transition, or gradient fallback */}
      {project.image ? (
        <div className="relative h-48 overflow-hidden border-b border-[#d4a23f]/25 bg-[#0a0406]">
          <motion.div
            key={`${project.id}-${position}`}
            initial={
              prefersReducedMotion
                ? false
                : isCenter
                  ? { clipPath: 'inset(0 100% 0 0)', scale: 1.18 }
                  : { opacity: 0.7, scale: 1.08 }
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
              className="h-full w-full object-cover object-top transition-all duration-200 ease-out group-hover:scale-110 group-hover:brightness-110"
            />
          </motion.div>

          {/* Sudden golden flash overlay when becoming active */}
          {!prefersReducedMotion && isCenter && (
            <motion.div
              key={`flash-${project.id}`}
              aria-hidden="true"
              initial={{ opacity: 0.65 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.34, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#f3d57a]/45 via-white/25 to-[#e11d48]/35 mix-blend-screen"
            />
          )}

          {/* Subtle bottom oxblood fade for seamless blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#120408] to-transparent"
          />

          <span className="absolute top-3 right-3 rounded-full border border-[#f3d57a]/40 bg-[#0a0406]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f3d57a] backdrop-blur-md">
            {project.year}
          </span>
        </div>
      ) : (
        <div
          className={`relative h-48 overflow-hidden bg-gradient-to-br p-5 ${theme.gradient}`}
        >
          <motion.div
            animate={
              prefersReducedMotion || !isCenter
                ? undefined
                : { x: [0, 6, 0], y: [0, -3, 0] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className={`h-14 w-24 rounded-xl backdrop-blur-sm ${theme.accentPill}`}
          />

          <motion.div
            animate={
              prefersReducedMotion || !isCenter
                ? undefined
                : { y: [0, -7, 0], rotateY: [0, 360] }
            }
            transition={{
              y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              rotateY: { duration: 8, repeat: Infinity, ease: 'linear' },
            }}
            className="absolute right-6 bottom-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/30 shadow-[0_12px_30px_rgba(0,0,0,0.3)] backdrop-blur-md [transform-style:preserve-3d]"
          >
            <Icon className="h-7 w-7 text-[#16080b]" />
          </motion.div>

          <span className="absolute top-4 right-4 rounded-full bg-black/35 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
            {project.year}
          </span>
        </div>
      )}

      {/* Bottom dark burgundy details panel */}
      <div className="p-6">
        <h3 className="font-serif-display text-2xl font-bold text-white">
          {project.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#d9c8c3]">
          {project.shortSubtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#d4a23f]/35 bg-[#1c080e] px-2.5 py-0.5 text-[11px] font-medium text-[#f5ece6]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
