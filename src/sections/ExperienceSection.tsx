import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightCard } from '../components/SpotlightCard'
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
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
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

      <div className="relative mt-12 space-y-6 pl-6 before:absolute before:inset-y-2 before:left-[7px] before:w-[2px] before:bg-gradient-to-b before:from-sky-400 before:via-violet-500 before:to-rose-500/20 sm:pl-10 sm:before:left-[11px]">
        {content.experience.items.map((item, idx) => {
          const isFirst = idx === 0
          return (
            <div key={item.id} data-exp-item className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[23px] h-3.5 w-3.5 rounded-full ring-4 ring-[#060714] sm:-left-[35px] ${
                  isFirst
                    ? 'bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.9)]'
                    : 'bg-rose-400 shadow-[0_0_16px_rgba(244,63,94,0.9)]'
                }`}
              />

              <SpotlightCard
                spotlightColor={
                  isFirst
                    ? 'rgba(56, 189, 248, 0.18)'
                    : 'rgba(244, 63, 94, 0.18)'
                }
                className="p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p
                      className={`mt-0.5 text-sm font-semibold ${
                        isFirst ? 'text-sky-300' : 'text-rose-300'
                      }`}
                    >
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                    <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isFirst ? 'bg-sky-400' : 'bg-rose-400'
                        }`}
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>
          )
        })}
      </div>
    </section>
  )
}
