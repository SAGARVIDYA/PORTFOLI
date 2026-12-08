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
      <div className="absolute top-1/2 right-[8%] h-80 w-80 -translate-y-1/2 rounded-full bg-gradient-to-tr from-sky-500/20 via-violet-500/20 to-rose-500/20 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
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
    <div className="mt-4 flex min-h-[2.4rem] items-center font-heading text-xl font-semibold text-white sm:text-2xl lg:text-[1.85rem]">
      <span className="text-gradient-prism">{activeText}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1.5 inline-block h-6 w-[2.5px] animate-pulse rounded-full bg-gradient-to-b from-sky-400 to-rose-400 align-middle sm:h-7"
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
            y: 36,
            opacity: 0,
            rotateX: -45,
            duration: 0.58,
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

      {/* Subtle directional readability mask without killing vibrancy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#060714]/90 via-[#060714]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#060714] to-transparent"
      />

      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            data-hero-badge
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 text-xs font-medium text-sky-200 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            <span>{content.hero.availabilityBadge}</span>
          </div>

          <p
            data-hero-fade
            className="mt-6 font-mono text-xs font-medium tracking-[0.22em] text-slate-400 uppercase"
          >
            {content.hero.greeting}
          </p>

          <h1
            aria-label={content.hero.name}
            className="mt-2 font-heading text-5xl leading-[1.01] font-extrabold tracking-tight text-white [perspective:800px] sm:text-6xl lg:text-[4.65rem]"
          >
            {nameWords.map((word, wordIdx) => (
              <span
                key={`${word}-${wordIdx}`}
                className="mr-[0.26em] inline-block whitespace-nowrap last:mr-0"
              >
                {Array.from(word).map((char, charIdx) => (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    data-hero-letter
                    aria-hidden="true"
                    className="inline-block bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-transparent will-change-transform"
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
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-8px_rgba(168,85,247,0.7)] transition hover:brightness-110"
            >
              <span>{content.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={content.hero.secondaryCta.href}
              download={content.hero.secondaryCta.downloadName}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-sky-400/50 hover:bg-white/[0.12]"
            >
              <Download className="h-4 w-4 text-sky-300" />
              <span>{content.hero.secondaryCta.label}</span>
            </MagneticButton>
          </div>

          <div
            data-hero-fade
            className="pointer-events-auto mt-12 inline-grid max-w-lg grid-cols-3 gap-6 rounded-2xl border border-white/12 bg-[#0b0e20]/70 px-6 py-4 backdrop-blur-xl"
          >
            {content.hero.stats.map((stat, idx) => (
              <div key={stat.label}>
                <div
                  className={`font-heading text-2xl font-bold sm:text-3xl ${
                    idx === 0
                      ? 'text-sky-300'
                      : idx === 1
                        ? 'text-violet-300'
                        : 'text-rose-300'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="pointer-events-auto absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase transition hover:text-sky-300 sm:inline-flex"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sky-400" />
        {content.hero.scrollHint}
      </a>
    </section>
  )
}
