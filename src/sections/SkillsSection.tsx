import { motion } from 'framer-motion'
import {
  Atom,
  Braces,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Send,
  Server,
  Table2,
  Terminal,
} from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { content, type SkillCardItem } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const skillIconMap: Record<SkillCardItem['iconKey'], typeof Atom> = {
  react: Atom,
  js: Braces,
  node: Server,
  api: Globe,
  python: Terminal,
  ai: Cpu,
  mongo: Database,
  html: FileCode2,
  sql: Table2,
  git: GitBranch,
  postman: Send,
  bootstrap: Layers,
}

export function SkillsSection() {
  const prefersReducedMotion = usePrefersReducedMotion()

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

      {/* Alternating Crimson & Oxblood 3D Cards with 3D Animated Icons (matches Image 4!) */}
      <div className="mt-12 grid grid-cols-2 gap-4 [perspective:1100px] sm:grid-cols-3 lg:grid-cols-4">
        {content.skills.cards.map((skill, index) => {
          const Icon = skillIconMap[skill.iconKey]
          const isCrimson = skill.variant === 'crimson'

          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { rotateX: 8, rotateY: -8, y: -6, scale: 1.02 }
              }
              className={`group relative overflow-hidden rounded-2xl p-5 [transform-style:preserve-3d] transition-shadow duration-300 ${
                isCrimson ? 'card-crimson' : 'card-oxblood'
              }`}
            >
              {/* Gold capsule top marker + 3D floating animated icon */}
              <div className="flex items-center justify-between gap-2">
                <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-[#f3d57a] to-[#d49d35]" />
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { rotateY: [0, 360] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 9 + (index % 4),
                          repeat: Infinity,
                          ease: 'linear',
                        }
                  }
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border [transform-style:preserve-3d] ${
                    isCrimson
                      ? 'border-white/25 bg-black/20 text-[#f3d57a]'
                      : 'border-[#d4a23f]/35 bg-[#1d080f] text-[#f3d57a]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </motion.div>
              </div>

              <h3
                className={`font-serif-display mt-5 text-xl font-bold sm:text-2xl ${
                  isCrimson ? 'text-white' : 'text-[#f3d57a]'
                }`}
              >
                {skill.name}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#e5d5cf]/80">
                {skill.category}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
