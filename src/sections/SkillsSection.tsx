import { motion } from 'framer-motion'
import { Code2, Database, Wrench } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../data/content'

const groupIcons = [Code2, Database, Wrench]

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

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 transition hover:border-white/20"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-indigo-300">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/20"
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
