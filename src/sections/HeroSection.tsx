import gsap from 'gsap'
import { ArrowRight, CheckCircle2, Cpu, Download, Wrench } from 'lucide-react'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { type ActionPhase } from '../components/HeroCanvas'
import { MagneticButton } from '../components/MagneticButton'
import { content } from '../data/content'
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
  { text: string; badgeClass: string; Icon: typeof Wrench }
> = {
  analyzing: {
    text: '01 · Analyzing problem',
    badgeClass: 'border-[#e11d48]/50 bg-[#881337]/80 text-[#fecdd3]',
    Icon: Wrench,
  },
  building: {
    text: '02 · Engineering solution',
    badgeClass: 'border-[#f59e0b]/50 bg-[#451a03]/80 text-[#fde68a]',
    Icon: Cpu,
  },
  achieved: {
    text: '03 · 200 OK achieved!',
    badgeClass: 'border-[#f3d57a]/70 bg-[#2a1a06]/90 text-[#f3d57a]',
    Icon: CheckCircle2,
  },
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [phase, setPhase] = useState<ActionPhase>('analyzing')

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
      {/* Full-bleed lazy-loaded 3D Developer Problem -> Solution -> Achieved Canvas */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<CanvasPlaceholder />}>
          <LazyHeroCanvas onPhaseChange={setPhase} />
        </Suspense>
      </div>

      {/* Warm vignette for crisp editorial typography legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0a0406]/95 via-[#0a0406]/55 to-transparent"
      />

      {/* Foreground Content + Floating Cards */}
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

        {/* Right side floating 3D HUD badges framed around the 3D animated character */}
        <div className="relative hidden min-h-[420px] lg:col-span-6 lg:block">
          {/* Live 3D Story Phase Indicator */}
          <div
            className={`pointer-events-auto absolute top-4 right-2 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium backdrop-blur-md transition-colors duration-300 ${activePhase.badgeClass}`}
          >
            <PhaseIcon className="h-3.5 w-3.5" />
            <span>{activePhase.text}</span>
          </div>

          {/* Floating card 1: API · 200 OK */}
          <div className="card-crimson pointer-events-auto absolute top-24 left-0 w-48 -rotate-3 rounded-xl px-4 py-3 backdrop-blur-md transition-transform duration-300 hover:rotate-0">
            <p className="font-mono text-xs font-bold text-white">
              {content.hero.floatingCards[0]?.title}
            </p>
            <p className="mt-0.5 text-[11px] text-rose-100/90">
              {content.hero.floatingCards[0]?.subtitle}
            </p>
          </div>

          {/* Floating card 2: <UI /> shipped */}
          <div className="card-oxblood pointer-events-auto absolute top-1/2 -right-2 w-48 rotate-3 rounded-xl px-4 py-3 backdrop-blur-md transition-transform duration-300 hover:rotate-0">
            <p className="font-mono text-xs font-bold text-[#f3d57a]">
              {content.hero.floatingCards[1]?.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#cbbab5]">
              {content.hero.floatingCards[1]?.subtitle}
            </p>
          </div>

          {/* Floating card 3: Chennai · IN */}
          <div className="card-oxblood pointer-events-auto absolute bottom-4 left-4 w-48 -rotate-2 rounded-xl px-4 py-3 backdrop-blur-md transition-transform duration-300 hover:rotate-0">
            <p className="font-mono text-xs font-bold text-[#f3d57a]">
              {content.hero.floatingCards[2]?.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#cbbab5]">
              {content.hero.floatingCards[2]?.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Tech Strip (matches Image 1!) */}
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
