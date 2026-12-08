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
      <div className="h-48 w-48 rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-500/15 via-slate-900/60 to-violet-600/20 blur-[1px]" />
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
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0b0d1a]/75 p-6 shadow-[0_24px_80px_-22px_rgba(34,211,238,0.28)] backdrop-blur-2xl sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-400/80 via-violet-400/70 to-transparent"
        />

        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-400 uppercase">
              {content.about.cardSubtitle}
            </span>
            <h3 className="mt-1 font-heading text-lg font-semibold text-white">
              {content.about.cardTitle}
            </h3>
          </div>
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {content.about.quickStats.map((stat, index) => {
            const Icon = statIcons[index % statIcons.length]
            const isCyan = stat.accent === 'cyan'

            return (
              <div
                key={stat.value}
                className={`rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition ${
                  isCyan
                    ? 'hover:border-cyan-400/40 hover:bg-cyan-500/[0.06]'
                    : 'hover:border-violet-400/40 hover:bg-violet-500/[0.06]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isCyan ? 'text-cyan-300' : 'text-violet-300'
                  }`}
                />
                <div className="mt-3 font-heading text-xl font-bold text-white sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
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
        {/* Large typographic column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
            {content.about.eyebrow}
          </span>

          <h2 className="text-gradient-neon mt-4 font-heading text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]">
            {content.about.displayName}
          </h2>

          <p className="mt-3 font-heading text-lg font-medium text-slate-200 sm:text-xl">
            {content.about.heading}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {content.about.bio}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {content.about.education.map((edu, idx) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-white/10 bg-[#0b0c15]/80 p-4 backdrop-blur-md transition hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] tracking-wider uppercase ${
                      idx === 0 ? 'text-cyan-400' : 'text-violet-400'
                    }`}
                  >
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {edu.score}
                  </span>
                </div>
                <p className="mt-2 font-heading text-sm font-semibold text-white">
                  {edu.degree}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual column: distorted 3D sphere beside the text + floating 3D glass stats card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex flex-col gap-6 lg:col-span-5"
        >
          <div className="relative h-52 w-full sm:h-64">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-transparent to-violet-500/25 blur-3xl"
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
