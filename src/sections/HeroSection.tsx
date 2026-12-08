import gsap from 'gsap'
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  Footprints,
  Lightbulb,
} from 'lucide-react'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { MagneticButton } from '../components/MagneticButton'
import { content, type ActionPhase } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const LazyHeroCanvas = lazy(() => import('../components/HeroCanvas'))

function CanvasPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-1/2 right-[8%] h-80 w-72 -translate-y-1/2 rounded-3xl border border-[#d4a23f]/30 bg-gradient-to-b from-[#2b0812] to-[#110408]" />
    </div>
  )
}

const phaseLabels: Record<
  ActionPhase,
  { text: string; badgeClass: string; Icon: typeof Cpu }
> = {
  walking: {
    text: '01 · Walking & thinking',
    badgeClass: 'border-[#e11d48]/50 bg-[#881337]/85 text-[#fecdd3]',
    Icon: Footprints,
  },
  sitting: {
    text: '02 · Sitting at workstation',
    badgeClass: 'border-[#f59e0b]/50 bg-[#451a03]/85 text-[#fde68a]',
    Icon: Lightbulb,
  },
  coding: {
    text: '03 · Coding the solution',
    badgeClass: 'border-[#d4a23f]/60 bg-[#2a1506]/85 text-[#fde68a]',
    Icon: Cpu,
  },
  achieved: {
    text: '04 · 200 OK achieved!',
    badgeClass:
      'border-[#f3d57a]/80 bg-[#2b1a04]/90 text-[#f3d57a] shadow-[0_0_24px_-4px_rgba(243,213,122,0.75)]',
    Icon: CheckCircle2,
  },
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [phase, setPhase] = useState<ActionPhase>('walking')

  const firstChars = useMemo(() => Array.from(content.hero.firstName), [])
  const lastChars = useMemo(() => Array.from(content.hero.lastName), [])

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .from('[data-hero-badge]', {
          y: 14,
          opacity: 0,
          duration: 0.45,
          clearProps: 'transform,opacity',
        })
        .from(
          '[data-hero-letter]',
          {
            y: 34,
            opacity: 0,
            duration: 0.55,
            stagger: 0.035,
            clearProps: 'transform,opacity',
          },
          '-=0.2',
        )
        .from(
          '[data-hero-fade]',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.25',
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const activePhase = phaseLabels[phase]
  const PhaseIcon = activePhase.Icon

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative -mt-16 flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-8"
    >
      {/* Full-bleed lazy-loaded 3D Anime Coding Room Canvas */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<CanvasPlaceholder />}>
          <LazyHeroCanvas onPhaseChange={setPhase} />
        </Suspense>
      </div>

      {/* Left readability vignette leaving right 3D room crystal clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0a0406]/95 via-[#0a0406]/50 to-transparent"
      />

      <div className="pointer-events-none relative z-20 mx-auto my-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div
            data-hero-badge
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#d4a23f]/35 bg-[#16070c]/85 px-4 py-1.5 text-xs font-medium text-[#f5ece6] backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#e11d48]" />
            <span>{content.hero.availabilityBadge}</span>
          </div>

          <p
            data-hero-fade
            className="mt-6 font-mono text-xs font-medium tracking-[0.26em] text-[#d4a23f] uppercase"
          >
            {content.hero.eyebrow}
          </p>

          <h1
            aria-label={content.hero.fullName}
            className="font-serif-display mt-3 text-6xl leading-[0.94] font-black tracking-tight sm:text-7xl lg:text-[5.5rem]"
          >
            <span className="block whitespace-nowrap text-white">
              {firstChars.map((char, idx) => (
                <span
                  key={`f-${idx}`}
                  data-hero-letter
                  aria-hidden="true"
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
            <span className="block whitespace-nowrap">
              {lastChars.map((char, idx) => (
                <span
                  key={`l-${idx}`}
                  data-hero-letter
                  aria-hidden="true"
                  className="text-gradient-gold-coral inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <p
            data-hero-fade
            className="font-serif-display mt-4 text-xl font-bold text-[#f3d57a] sm:text-2xl"
          >
            {content.hero.role}
          </p>

          <p
            data-hero-fade
            className="mt-4 max-w-md text-sm leading-relaxed text-[#d9c8c3] sm:text-base"
          >
            {content.hero.description}
          </p>

          <div
            data-hero-fade
            className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href={content.hero.primaryCta.href}
              className="btn-gold inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-bold transition"
            >
              <span>{content.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={content.hero.secondaryCta.href}
              download={content.hero.secondaryCta.downloadName}
              className="inline-flex items-center justify-center rounded-full border border-[#d4a23f]/45 bg-[#13060a]/85 px-6 py-3 text-sm font-semibold text-[#f5ece6] backdrop-blur-md transition hover:border-[#f3d57a] hover:bg-[#1e0a10]"
            >
              <Download className="h-4 w-4 text-[#f3d57a]" />
              <span>{content.hero.secondaryCta.label}</span>
            </MagneticButton>
          </div>
        </div>

        {/* Outer edge HUD badges leaving the 3D anime room & character unobstructed */}
        <div className="relative hidden min-h-[440px] lg:col-span-6 lg:block">
          <div
            className={`pointer-events-auto absolute -top-2 right-0 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] font-semibold backdrop-blur-md transition-all duration-300 ${activePhase.badgeClass}`}
          >
            <PhaseIcon className="h-3.5 w-3.5" />
            <span>{activePhase.text}</span>
          </div>

          <div className="card-crimson glow-card pointer-events-auto absolute top-14 -left-4 w-44 -rotate-3 rounded-xl px-3.5 py-2.5 backdrop-blur-md hover:rotate-0">
            <p className="font-mono text-xs font-bold text-white">
              {content.hero.floatingCards[0]?.title}
            </p>
            <p className="mt-0.5 text-[11px] text-rose-100/90">
              {content.hero.floatingCards[0]?.subtitle}
            </p>
          </div>

          <div className="card-oxblood glow-card pointer-events-auto absolute right-0 -bottom-4 w-44 rotate-2 rounded-xl px-3.5 py-2.5 backdrop-blur-md hover:rotate-0">
            <p className="font-mono text-xs font-bold text-[#f3d57a]">
              {content.hero.floatingCards[1]?.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#cbbab5]">
              {content.hero.floatingCards[1]?.subtitle}
            </p>
          </div>

          <div className="card-oxblood glow-card pointer-events-auto absolute -bottom-4 left-2 w-44 -rotate-2 rounded-xl px-3.5 py-2.5 backdrop-blur-md hover:rotate-0">
            <p className="font-mono text-xs font-bold text-[#f3d57a]">
              {content.hero.floatingCards[2]?.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#cbbab5]">
              {content.hero.floatingCards[2]?.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Tech Strip */}
      <div className="relative z-20 mx-auto mt-10 w-full max-w-6xl border-t border-[#d4a23f]/15 px-5 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-[#d4a23f]/85">
          {content.hero.techStrip.map((tech) => (
            <span key={tech} className="transition hover:text-[#f3d57a]">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
