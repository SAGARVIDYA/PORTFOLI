import gsap from 'gsap'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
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
      <div className="absolute top-1/2 right-[8%] h-72 w-72 -translate-y-1/2 rounded-full border border-white/10 bg-gradient-to-br from-indigo-500/12 via-zinc-900/50 to-zinc-800/15 blur-[1px] sm:h-96 sm:w-96" />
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

    let delay = isDeleting ? 34 : 64
    if (!isDeleting && charCount === currentWord.length) {
      delay = 1800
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
    <div className="mt-4 flex min-h-[2.25rem] items-center font-heading text-xl font-medium text-zinc-200 sm:text-2xl lg:text-[1.65rem]">
      <span className="text-gradient-accent">{activeText}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-indigo-400 align-middle sm:h-7"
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
          y: 14,
          opacity: 0,
          duration: 0.45,
          clearProps: 'transform,opacity',
        })
        .from(
          '[data-hero-letter]',
          {
            y: 32,
            opacity: 0,
            rotateX: -40,
            duration: 0.55,
            stagger: 0.03,
            clearProps: 'transform,opacity',
          },
          '-=0.2',
        )
        .from(
          '[data-hero-fade]',
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          '-=0.28',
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
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<CanvasPlaceholder />}>
          <LazyHeroCanvas />
        </Suspense>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#09090b]/92 via-[#09090b]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#09090b] to-transparent"
      />

      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            data-hero-badge
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>{content.hero.availabilityBadge}</span>
          </div>

          <p
            data-hero-fade
            className="mt-6 font-mono text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase"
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
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {content.hero.description}
          </p>

          <div
            data-hero-fade
            className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={content.hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-7 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
            >
              <span>{content.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={content.hero.secondaryCta.href}
              download={content.hero.secondaryCta.downloadName}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-zinc-100 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4 text-zinc-300" />
              <span>{content.hero.secondaryCta.label}</span>
            </MagneticButton>
          </div>

          <div
            data-hero-fade
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/[0.1] pt-7"
          >
            {content.hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="pointer-events-auto absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase transition hover:text-zinc-200 sm:inline-flex"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-zinc-400" />
        {content.hero.scrollHint}
      </a>
    </section>
  )
}
