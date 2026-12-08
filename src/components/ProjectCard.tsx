import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react'
import { SpotlightCard } from './SpotlightCard'
import { content, type ProjectItem } from '../data/content'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

const cardThemes = [
  {
    spotlight: 'rgba(56, 189, 248, 0.2)',
    bar: 'from-sky-400 via-violet-500 to-rose-500',
    badge: 'border-sky-400/35 bg-sky-400/10 text-sky-200',
    mesh: 'from-sky-500/20 via-violet-500/10 to-transparent',
    tag: 'border-sky-400/20 bg-sky-500/[0.07] text-sky-100',
  },
  {
    spotlight: 'rgba(244, 63, 94, 0.18)',
    bar: 'from-rose-400 via-fuchsia-500 to-violet-500',
    badge: 'border-rose-400/35 bg-rose-400/10 text-rose-200',
    mesh: 'from-rose-500/20 via-fuchsia-500/10 to-transparent',
    tag: 'border-rose-400/20 bg-rose-500/[0.07] text-rose-100',
  },
  {
    spotlight: 'rgba(168, 85, 247, 0.2)',
    bar: 'from-violet-400 via-sky-400 to-emerald-400',
    mesh: 'from-violet-500/20 via-sky-500/10 to-transparent',
    badge: 'border-violet-400/35 bg-violet-400/10 text-violet-200',
    tag: 'border-violet-400/20 bg-violet-500/[0.07] text-violet-100',
  },
  {
    spotlight: 'rgba(251, 191, 36, 0.16)',
    bar: 'from-amber-400 via-rose-400 to-violet-500',
    mesh: 'from-amber-500/18 via-rose-500/10 to-transparent',
    badge: 'border-amber-400/35 bg-amber-400/10 text-amber-200',
    tag: 'border-amber-400/20 bg-amber-500/[0.07] text-amber-100',
  },
]

export function ProjectCard({ project, index }: ProjectCardProps) {
  const theme = cardThemes[index % cardThemes.length]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={project.featured ? 'md:col-span-2' : ''}
    >
      <SpotlightCard spotlightColor={theme.spotlight} className="h-full">
        <div
          aria-hidden="true"
          className={`h-[2px] w-full bg-gradient-to-r ${theme.bar}`}
        />

        <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-gradient-to-br ${theme.mesh} blur-2xl`}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${theme.badge}`}
              >
                {project.featured && <Sparkles className="h-3 w-3" />}
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {project.year}
              </span>
            </div>

            <h3
              className={`mt-5 font-heading font-bold text-white transition group-hover:text-sky-200 ${
                project.featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-3 text-sm leading-relaxed text-slate-300 ${
                project.featured ? 'max-w-3xl sm:text-base' : ''
              }`}
            >
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${theme.tag}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="font-mono text-xs font-medium text-slate-300">
              {project.metric}
            </span>

            <div className="flex items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  {content.projects.repoLabel}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  {content.projects.liveLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}
