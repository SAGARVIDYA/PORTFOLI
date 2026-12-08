import gsap from 'gsap'
import { ArrowDown, ArrowRight, Download, Sparkles } from 'lucide-react'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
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
      <div className="absolute top-1/2 right-[8%] h-72 w-72 -translate-y-1/2 rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-500/12 via-slate-900/50 to-violet-600/15 blur-[2px] shadow-[0_0_90px_-20px_rgba(34,211,238,0.35)] sm:h-96 sm:w-96" />
    </div>
  )
}

function TypewriterSubtitle({ roles }: { roles: string[] }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || roles.length === 0) {
      return
    }

    const currentWord = roles[roleIndex % roles.length]

    let delay = isDeleting ? 36 : 68
    if (!isDeleting && charCount === currentWord.length) {
      delay = 1750
    } else if (isDeleting && charCount === 0) {
      delay = 260
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentWord.length) {
        setCharCount((prev) => prev + 1)
      } else if (!isDeleting && charCount === currentWord.length) {
        setIsDeleting(true)
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [charCount, isDeleting, prefersReducedMotion, roleIndex, roles])

  const activeText = prefersReducedMotion
    ? (roles[0] ?? '')
    : (roles[roleIndex % roles.length] ?? '').slice(0, charCount)

  return (
    <div className="mt-4 flex min-h-[2.25rem] items-center font-heading text-xl font-medium text-slate-200 sm:text-2xl lg:text-[1.75rem]">
      <span className="text-gradient-neon">{activeText}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-cyan-400 align-middle shadow-[0_0_8px_rgba(34,211,238,0.9)] sm:h-7"
        />
      )}
    </div>
  )
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const nameWords = useMemo(() => content.hero.name.split(' '), [])

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .from('[data-hero-badge]', {
          y: 16,
          opacity: 0,
          duration: 0.5,
          clearProps: 'transform,opacity',
        })
        .from(
          '[data-hero-letter]',
          {
            y: 36,
            opacity: 0,
            rotateX: -45,
            duration: 0.6,
            stagger: 0.032,
            clearProps: 'transform,opacity',
          },
          '-=0.25',
        )
        .from(
          '[data-hero-fade]',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.3',
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden pt-20 pb-14"
    >
      {/* Full-screen lazy-loaded interactive 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<CanvasPlaceholder />}>
          <LazyHeroCanvas />
        </Suspense>
      </div>

      {/* Subtle readability gradient overlay on the left side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#05050a]/90 via-[#05050a]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#05050a] to-transparent"
      />

      {/* Foreground Hero Content */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            data-hero-badge
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>{content.hero.availabilityBadge}</span>
          </div>

          <p
            data-hero-fade
            className="mt-6 text-sm font-medium tracking-widest text-slate-400 uppercase"
          >
            {content.hero.greeting}
          </p>

          <h1
            aria-label={content.hero.name}
            className="mt-2 font-heading text-5xl leading-[1.03] font-bold tracking-tight text-white [perspective:800px] sm:text-6xl lg:text-7xl"
          >
            {nameWords.map((word, wordIdx) => (
              <span
                key={`${word}-${wordIdx}`}
                className="mr-[0.28em] inline-block whitespace-nowrap last:mr-0"
              >
                {Array.from(word).map((char, charIdx) => (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    data-hero-letter
                    aria-hidden="true"
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div data-hero-fade>
            <TypewriterSubtitle roles={content.hero.roles} />
          </div>

          <p
            data-hero-fade
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {content.hero.description}
          </p>

          <div
            data-hero-fade
            className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={content.hero.primaryCta.href}
              className="glow-cyan inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              <span>{content.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={content.hero.secondaryCta.href}
              download={content.hero.secondaryCta.downloadName}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-[#0b0c15]/80 px-7 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-white"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              <span>{content.hero.secondaryCta.label}</span>
            </MagneticButton>
          </div>

          <div
            data-hero-fade
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/12 pt-7"
          >
            {content.hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-400 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="pointer-events-auto absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium tracking-widest text-slate-400 uppercase transition hover:text-cyan-300 sm:inline-flex"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-cyan-400" />
        {content.hero.scrollHint}
      </a>
    </section>
  )
}
