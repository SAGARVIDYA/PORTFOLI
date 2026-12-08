import { motion } from 'framer-motion'
import { Box, Code2, Sparkles } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../data/content'

const groupIcons = [Code2, Box, Sparkles]

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <SectionHeader
        eyebrow={content.skills.eyebrow}
        heading={content.skills.heading}
        subheading={content.skills.subheading}
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {content.skills.groups.map((group, index) => {
          const Icon = groupIcons[index % groupIcons.length]
          const isCyan = group.accent === 'cyan'

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`rounded-2xl border border-white/10 bg-[#0b0c15]/85 p-6 backdrop-blur-md transition ${
                isCyan
                  ? 'hover:border-cyan-400/45 hover:shadow-[0_0_32px_-14px_rgba(34,211,238,0.5)]'
                  : 'hover:border-violet-400/45 hover:shadow-[0_0_32px_-14px_rgba(168,85,247,0.5)]'
              }`}
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                  isCyan
                    ? 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300'
                    : 'border-violet-400/30 bg-violet-500/10 text-violet-300'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      isCyan
                        ? 'border-cyan-400/20 bg-cyan-500/[0.06] text-cyan-100 hover:border-cyan-400/50'
                        : 'border-violet-400/20 bg-violet-500/[0.06] text-violet-100 hover:border-violet-400/50'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
