import { useMemo, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../data/content'

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>(
    content.projects.filterAllLabel,
  )

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(content.projects.items.map((item) => item.category)),
    )
    return [content.projects.filterAllLabel, ...unique]
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === content.projects.filterAllLabel) {
      return content.projects.items
    }
    return content.projects.items.filter(
      (item) => item.category === activeCategory,
    )
  }, [activeCategory])

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={content.projects.eyebrow}
          heading={content.projects.heading}
          subheading={content.projects.subheading}
        />

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-transparent bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 text-white shadow-[0_0_24px_-6px_rgba(168,85,247,0.8)]'
                    : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
