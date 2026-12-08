import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-exp-item]', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <SectionHeader
        eyebrow={content.experience.eyebrow}
        heading={content.experience.heading}
        subheading={content.experience.subheading}
      />

      <div className="relative mt-12 space-y-6 pl-6 before:absolute before:inset-y-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-white/30 before:via-white/15 before:to-transparent sm:pl-10 sm:before:left-[11px]">
        {content.experience.items.map((item) => (
          <article
            key={item.id}
            data-exp-item
            className="relative rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 transition hover:border-white/20 sm:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[22px] h-3 w-3 rounded-full bg-indigo-400 ring-4 ring-[#09090b] sm:-left-[34px]"
            />

            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-indigo-300">
                  {item.company}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono">
                  {item.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                  {item.location}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {item.summary}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
