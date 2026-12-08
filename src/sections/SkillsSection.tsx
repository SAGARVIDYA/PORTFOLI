import { motion } from 'framer-motion'
import { Code2, Database, Wrench } from 'lucide-react'
import { useMemo } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightCard } from '../components/SpotlightCard'
import { content } from '../data/content'

const groupIcons = [Code2, Database, Wrench]

const groupStyles = [
  {
    spotlight: 'rgba(56, 189, 248, 0.2)',
    iconBox: 'border-sky-400/35 bg-sky-400/12 text-sky-300',
    pill: 'border-sky-400/25 bg-sky-500/[0.08] text-sky-100 hover:border-sky-400/60',
  },
  {
    spotlight: 'rgba(168, 85, 247, 0.2)',
    iconBox: 'border-violet-400/35 bg-violet-400/12 text-violet-300',
    pill: 'border-violet-400/25 bg-violet-500/[0.08] text-violet-100 hover:border-violet-400/60',
  },
  {
    spotlight: 'rgba(244, 63, 94, 0.18)',
    iconBox: 'border-rose-400/35 bg-rose-400/12 text-rose-300',
    pill: 'border-rose-400/25 bg-rose-500/[0.08] text-rose-100 hover:border-rose-400/60',
  },
]

export function SkillsSection() {
  const allSkills = useMemo(
    () => content.skills.groups.flatMap((group) => group.items),
    [],
  )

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

      {/* Animated skill ticker */}
      <div
        aria-hidden="true"
        className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e20]/70 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="animate-marquee flex w-max gap-3 px-4">
          {[...allSkills, ...allSkills].map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs font-medium text-slate-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-rose-400" />
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {content.skills.groups.map((group, index) => {
          const Icon = groupIcons[index % groupIcons.length]
          const style = groupStyles[index % groupStyles.length]

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <SpotlightCard spotlightColor={style.spotlight} className="h-full p-6">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconBox}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 font-heading text-xl font-bold text-white">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${style.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
