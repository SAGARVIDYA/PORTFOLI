import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Briefcase, GraduationCap, Layers, MapPin } from 'lucide-react'
import { lazy, Suspense, type PointerEvent } from 'react'
import { content } from '../data/content'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const LazyAboutSphereCanvas = lazy(
  () => import('../components/AboutSphereCanvas'),
)

const statIcons = [GraduationCap, Briefcase, Layers, MapPin]

function SpherePlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-44 w-44 rounded-full border border-white/10 bg-gradient-to-br from-zinc-800/60 via-zinc-900/70 to-indigo-950/50" />
    </div>
  )
}

function FloatingGlassStatsCard() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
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
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#111114]/80 p-6 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              {content.about.cardSubtitle}
            </span>
            <h3 className="mt-1 font-heading text-lg font-semibold text-white">
              {content.about.cardTitle}
            </h3>
          </div>
          <span className="inline-flex h-2 w-2 rounded-full bg-indigo-400" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {content.about.quickStats.map((stat, index) => {
            const Icon = statIcons[index % statIcons.length]

            return (
              <div
                key={stat.value}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-white/20 hover:bg-white/[0.045]"
              >
                <Icon className="h-4 w-4 text-indigo-300" />
                <div className="mt-3 font-heading text-xl font-bold text-white sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-zinc-400">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

export function AboutSection() {
  const isMobile = useIsMobile()

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            {content.about.eyebrow}
          </span>

          <h2 className="text-gradient-editorial mt-4 font-heading text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]">
            {content.about.displayName}
          </h2>

          <p className="mt-3 font-heading text-lg font-medium text-zinc-200 sm:text-xl">
            {content.about.heading}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {content.about.bio}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {content.about.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-4 transition hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200">
                    {edu.score}
                  </span>
                </div>
                <p className="mt-2 font-heading text-sm font-semibold text-white">
                  {edu.degree}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex flex-col gap-6 lg:col-span-5"
        >
          <div className="relative h-52 w-full sm:h-64">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-indigo-500/10 blur-3xl"
            />
            {isMobile ? (
              <SpherePlaceholder />
            ) : (
              <Suspense fallback={<SpherePlaceholder />}>
                <LazyAboutSphereCanvas />
              </Suspense>
            )}
          </div>

          <FloatingGlassStatsCard />
        </motion.div>
      </div>
    </section>
  )
}
