import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Briefcase, Cpu, GraduationCap, Layers, MapPin } from 'lucide-react'
import { type PointerEvent } from 'react'
import { content } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const statIcons = [GraduationCap, Briefcase, Layers, MapPin]

/**
 * 3D isometric stacked AI / UI / API card sculpture with glowing hover transitions
 */
function StackedLayers3D() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <div className="relative flex h-64 items-center justify-center [perspective:1000px] sm:h-72">
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [-14, -10, -14], scale: [1, 1.04, 1] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute h-36 w-72 rounded-[100%] border border-[#d4a23f]/60 shadow-[0_0_38px_-6px_rgba(243,213,122,0.55)]"
      />

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative h-48 w-64 [transform-style:preserve-3d]"
      >
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { translateZ: 32, y: 12 }}
          className="card-crimson glow-card absolute inset-x-0 bottom-0 h-28 rounded-2xl p-4 [transform:rotateX(56deg)_rotateZ(-24deg)_translateZ(-24px)]"
        >
          <span className="font-mono text-xs font-bold text-rose-100">API</span>
          <div className="mt-2 space-y-1.5 opacity-60">
            <div className="h-1.5 w-3/4 rounded-full bg-white/60" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/40" />
          </div>
        </motion.div>

        <motion.div
          whileHover={prefersReducedMotion ? undefined : { translateZ: 40 }}
          className="card-oxblood glow-card absolute inset-x-0 bottom-7 h-28 rounded-2xl p-4 [transform:rotateX(56deg)_rotateZ(-24deg)_translateZ(10px)]"
        >
          <span className="font-mono text-xs font-bold text-[#f3d57a]">UI</span>
          <div className="mt-2 grid grid-cols-3 gap-2 opacity-75">
            <div className="col-span-2 h-8 rounded-lg bg-[#be123c]/70" />
            <div className="h-8 rounded-lg border border-[#d4a23f]/40 bg-[#1f0a10]" />
          </div>
        </motion.div>

        <motion.div
          whileHover={prefersReducedMotion ? undefined : { translateZ: 54, y: -12 }}
          className="btn-gold glow-card absolute inset-x-0 bottom-14 h-28 rounded-2xl p-4 [transform:rotateX(56deg)_rotateZ(-24deg)_translateZ(44px)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-extrabold text-[#16080b]">
              AI
            </span>
            <Cpu className="h-4 w-4 text-[#16080b]" />
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-[#16080b]/45" />
            <div className="h-1.5 w-3/5 rounded-full bg-[#16080b]/35" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#16080b]/25" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function FloatingGlassStatsCard() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 180,
    damping: 20,
  })

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div className="[perspective:1100px]">
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 12, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="card-oxblood glow-card relative overflow-hidden rounded-3xl p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#d4a23f]/20 pb-4">
          <div className="min-w-0">
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#d4a23f] uppercase">
              {content.about.cardSubtitle}
            </span>
            <h3 className="font-serif-display mt-1 text-lg font-bold text-white">
              {content.about.cardTitle}
            </h3>
          </div>
          <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#f3d57a] shadow-[0_0_14px_rgba(243,213,122,0.95)]" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {content.about.quickStats.map((stat, index) => {
            const Icon = statIcons[index % statIcons.length]
            const isCrimson = index % 2 === 1

            return (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.12 + index * 0.08 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }
                }
                className={`glow-card min-w-0 rounded-2xl p-3.5 sm:p-4 ${
                  isCrimson ? 'card-crimson' : 'card-oxblood'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isCrimson ? 'text-[#f3d57a]' : 'text-[#d4a23f]'
                  }`}
                />
                <div className="font-serif-display mt-2.5 truncate text-lg font-bold text-white sm:text-xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 truncate text-[11px] text-[#e5d5cf] sm:text-xs">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

export function AboutSection() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-7"
        >
          <span className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#d4a23f] uppercase">
            {content.about.eyebrow}
          </span>

          <h2 className="font-serif-display mt-3 text-4xl leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-6xl">
            {content.about.heading}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#d9c8c3] sm:text-lg">
            {content.about.bio}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {content.about.education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 24, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: 0.1 + idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }
                }
                className={`glow-card rounded-2xl p-5 ${
                  idx === 0 ? 'card-oxblood' : 'card-crimson'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-[#f3d57a] uppercase">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-[#f3d57a]/35 bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                    {edu.score}
                  </span>
                </div>
                <p className="font-serif-display mt-2.5 text-lg font-bold text-white">
                  {edu.degree}
                </p>
                <p className="mt-1 text-xs text-[#e5d5cf]">{edu.institution}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
          <StackedLayers3D />
          <FloatingGlassStatsCard />
        </div>
      </div>
    </section>
  )
}
