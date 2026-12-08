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

      <div className="relative mt-12 space-y-6 pl-6 before:absolute before:inset-y-2 before:left-[7px] before:w-[2px] before:bg-gradient-to-b before:from-[#f3d57a] before:via-[#e11d48] before:to-transparent sm:pl-10 sm:before:left-[11px]">
        {content.experience.items.map((item, idx) => {
          const isGold = idx === 0

          return (
            <article
              key={item.id}
              data-exp-item
              className={`glow-card relative rounded-2xl p-6 transition hover:-translate-y-1 sm:p-7 ${
                isGold ? 'card-oxblood' : 'card-crimson'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[23px] h-3.5 w-3.5 rounded-full ring-4 ring-[#0a0406] sm:-left-[35px] ${
                  isGold
                    ? 'bg-[#f3d57a] shadow-[0_0_16px_rgba(243,213,122,0.9)]'
                    : 'bg-[#e11d48] shadow-[0_0_16px_rgba(225,29,72,0.9)]'
                }`}
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-white sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#f3d57a]">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#e9dad4]">
                  <span className="rounded-full border border-[#f3d57a]/35 bg-black/25 px-3 py-1 font-mono">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#f3d57a]" />
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#f5ece6]">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-[#e4d3cd]">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f3d57a]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
