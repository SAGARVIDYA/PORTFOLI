import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react'
import { content, type ProjectItem } from '../data/content'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isCyan = project.accent === 'cyan'

  const borderHoverClass = isCyan
    ? 'hover:border-cyan-400/50 hover:shadow-[0_0_36px_-12px_rgba(34,211,238,0.45)]'
    : 'hover:border-violet-400/50 hover:shadow-[0_0_36px_-12px_rgba(168,85,247,0.45)]'

  const badgeClass = isCyan
    ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
    : 'border-violet-400/30 bg-violet-400/10 text-violet-300'

  const topBarClass = isCyan
    ? 'from-cyan-400/80 via-cyan-300/30 to-transparent'
    : 'from-violet-400/80 via-violet-300/30 to-transparent'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c15]/85 p-6 backdrop-blur-md transition-all duration-300 ${borderHoverClass}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${topBarClass}`}
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${badgeClass}`}
          >
            {project.featured && <Sparkles className="h-3 w-3" />}
            {project.category}
          </span>
          <span className="font-mono text-xs text-slate-500">{project.year}</span>
        </div>

        <h3 className="mt-5 font-heading text-xl font-semibold text-white transition group-hover:text-cyan-200 sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
        <span className="text-xs font-medium text-slate-400">{project.metric}</span>

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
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
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-cyan-200"
            >
              {content.projects.liveLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
