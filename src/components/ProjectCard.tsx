import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { content, type ProjectItem } from '../data/content'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 transition-colors duration-300 hover:border-white/20 hover:bg-[#141418]"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-zinc-300">
            {project.featured && (
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            )}
            {project.category}
          </span>
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        <h3 className="mt-5 font-heading text-xl font-semibold text-white transition group-hover:text-indigo-200 sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-xs font-medium text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
        <span className="font-mono text-xs text-zinc-400">{project.metric}</span>

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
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
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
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
