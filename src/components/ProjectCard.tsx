import { motion } from 'framer-motion'
import { Cpu, Layers, Sparkles, Terminal } from 'lucide-react'
import { type ProjectItem } from '../data/content'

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
  if (position === 'hidden') {
    return null
  }

  const theme = topThemeStyles[project.theme]
  const Icon = theme.Icon
  const isCenter = position === 'center'

  const transformClass =
    position === 'center'
      ? 'z-20 scale-100 opacity-100 [transform:rotateY(0deg)_translateZ(20px)]'
      : position === 'left'
        ? 'z-10 hidden cursor-pointer opacity-80 hover:opacity-100 md:block [transform:perspective(1100px)_rotateY(16deg)_scale(0.88)]'
        : 'z-10 hidden cursor-pointer opacity-80 hover:opacity-100 md:block [transform:perspective(1100px)_rotateY(-16deg)_scale(0.88)]'

  return (
    <motion.article
      layout
      onClick={isCenter ? undefined : onSelect}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full max-w-[330px] overflow-hidden rounded-3xl border border-[#d4a23f]/35 bg-[#120408] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] transition-all duration-300 ${transformClass}`}
    >
      {/* Top gradient graphic panel (matches Image 3!) */}
      <div
        className={`relative h-44 overflow-hidden bg-gradient-to-br p-5 ${theme.gradient}`}
      >
        <div
          className={`h-14 w-24 rounded-xl backdrop-blur-sm ${theme.accentPill}`}
        />

        {/* Animated 3D floating icon circle */}
        <motion.div
          animate={isCenter ? { y: [0, -6, 0], rotateY: [0, 12, 0] } : undefined}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-6 bottom-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/25 shadow-[0_12px_28px_rgba(0,0,0,0.28)] backdrop-blur-md"
        >
          <Icon className="h-7 w-7 text-[#16080b]" />
        </motion.div>

        <span className="absolute top-4 right-4 rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
          {project.year}
        </span>
      </div>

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
