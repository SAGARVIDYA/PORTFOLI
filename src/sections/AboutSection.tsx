import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Briefcase, GraduationCap, Layers, MapPin } from 'lucide-react'
import { lazy, Suspense, type PointerEvent } from 'react'
import { SpotlightCard } from '../components/SpotlightCard'
import { content } from '../data/content'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const LazyAboutPrismCanvas = lazy(
  () => import('../components/AboutSphereCanvas'),
)

const statIcons = [GraduationCap, Briefcase, Layers, MapPin]

const statColorStyles = [
  {
    icon: 'text-sky-300',
    bg: 'border-sky-400/25 bg-sky-400/10',
    glow: 'from-sky-400/20 to-transparent',
  },
  {
    icon: 'text-violet-300',
    bg: 'border-violet-400/25 bg-violet-400/10',
    glow: 'from-violet-400/20 to-transparent',
  },
  {
    icon: 'text-rose-300',
    bg: 'border-rose-400/25 bg-rose-400/10',
    glow: 'from-rose-400/20 to-transparent',
  },
  {
    icon: 'text-amber-300',
    bg: 'border-amber-400/25 bg-amber-400/10',
    glow: 'from-amber-400/20 to-transparent',
  },
]

function PrismPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-44 w-44 rounded-3xl rotate-12 bg-gradient-to-tr from-sky-500/25 via-violet-500/25 to-rose-500/25 blur-xl" />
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
        className="glass-panel relative overflow-hidden rounded-3xl border border-white/15 p-6 backdrop-blur-2xl sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500"
        />

        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-sky-300 uppercase">
              {content.about.cardSubtitle}
            </span>
            <h3 className="mt-1 font-heading text-lg font-bold text-white">
              {content.about.cardTitle}
            </h3>
          </div>
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-sky-400 to-rose-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {content.about.quickStats.map((stat, index) => {
            const Icon = statIcons[index % statIcons.length]
            const palette = statColorStyles[index % statColorStyles.length]

            return (
              <div
                key={stat.value}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${palette.glow} opacity-45`}
                />
                <div className="relative z-10">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${palette.bg}`}
                  >
                    <Icon className={`h-4 w-4 ${palette.icon}`} />
                  </span>
                  <div className="mt-3 font-heading text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-300">
                    {stat.label}
                  </div>
                </div>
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
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.18em] text-violet-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-rose-400" />
            {content.about.eyebrow}
          </span>

          <h2 className="text-gradient-vibrant mt-5 font-heading text-5xl leading-[1.01] font-extrabold tracking-tight sm:text-6xl lg:text-[4.35rem]">
            {content.about.displayName}
          </h2>

          <p className="mt-3 font-heading text-lg font-semibold text-white sm:text-xl">
            {content.about.heading}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {content.about.bio}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {content.about.education.map((edu, idx) => (
              <SpotlightCard
                key={edu.degree}
                spotlightColor={
                  idx === 0
                    ? 'rgba(56, 189, 248, 0.18)'
                    : 'rgba(244, 63, 94, 0.18)'
                }
                className="rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-medium tracking-wider uppercase ${
                      idx === 0 ? 'text-sky-300' : 'text-rose-300'
                    }`}
                  >
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                    {edu.score}
                  </span>
                </div>
                <p className="mt-2.5 font-heading text-base font-bold text-white">
                  {edu.degree}
                </p>
                <p className="mt-1 text-xs text-slate-300">{edu.institution}</p>
              </SpotlightCard>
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
          <div className="relative h-56 w-full sm:h-64">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-sky-500/20 via-violet-500/20 to-rose-500/20 blur-3xl"
            />
            {isMobile ? (
              <PrismPlaceholder />
            ) : (
              <Suspense fallback={<PrismPlaceholder />}>
                <LazyAboutPrismCanvas />
              </Suspense>
            )}
          </div>

          <FloatingGlassStatsCard />
        </motion.div>
      </div>
    </section>
  )
}
