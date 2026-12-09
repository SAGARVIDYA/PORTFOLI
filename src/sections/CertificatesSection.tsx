import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Terminal,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { triggerAskAI } from '../utils/askAIEvent'

export function CertificatesSection() {
  const certs = content.certificates.items
  const prefersReducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const total = certs.length
  const activeCert = certs[activeIndex]

  // One-by-one deck cycling with 10s auto-timer (pauses on hover, lightbox, or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || isPaused || lightboxOpen || total <= 1) {
      return
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 10000)
    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, lightboxOpen, prefersReducedMotion, total])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <section
      id="certificates"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={content.certificates.eyebrow}
          heading={content.certificates.heading}
          subheading={content.certificates.subheading}
        />

        <div className="flex items-center gap-2.5">
          <span className="mr-1 font-mono text-xs text-[#d4a23f]">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            aria-label="Previous certificate"
            onClick={handlePrev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a23f]/35 bg-[#14060a] text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#1f0910]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next certificate"
            onClick={handleNext}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a23f]/35 bg-[#14060a] text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#1f0910]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left Sidebar Certificate Selector */}
        <div className="space-y-2.5 lg:col-span-5">
          {certs.map((cert, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={cert.id}
                type="button"
                data-touched={isActive ? 'true' : undefined}
                onClick={() => setActiveIndex(idx)}
                className="card-touch-crimson flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-transform duration-200 hover:translate-x-1"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${
                      isActive
                        ? 'border-[#f3d57a] bg-[#f3d57a] text-[#16080b]'
                        : 'border-[#d4a23f]/35 bg-[#14060a] text-[#f3d57a]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <p className="font-serif-display truncate text-sm font-bold text-white sm:text-base">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[#e5d5cf]/85">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>

                <Award
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#f3d57a]' : 'text-[#d4a23f]/65'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Right 3D Stacked Certificate Deck (Coming One-by-One Effect) */}
        <div className="relative flex flex-col items-center lg:col-span-7">
          <div className="relative h-[340px] w-full max-w-[520px] [perspective:1200px] sm:h-[400px]">
            {certs.map((cert, idx) => {
              const offset = (idx - activeIndex + total) % total
              const isFront = offset === 0
              const visibleInStack = offset <= 3

              if (!visibleInStack) {
                return null
              }

              const rotateZ = isFront
                ? 0
                : offset % 2 === 1
                  ? offset * 2.2
                  : -offset * 2.2

              return (
                <motion.div
                  key={cert.id}
                  onClick={() => {
                    if (isFront) {
                      setLightboxOpen(true)
                    } else {
                      setActiveIndex(idx)
                    }
                  }}
                  initial={false}
                  animate={{
                    x: isFront ? 0 : offset * 10,
                    y: isFront ? 0 : offset * 14,
                    scale: 1 - offset * 0.045,
                    rotateZ,
                    opacity: isFront ? 1 : Math.max(0.35, 1 - offset * 0.22),
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                  }}
                  style={{
                    zIndex: total - offset,
                    transformOrigin: 'center bottom',
                  }}
                  className={`group absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border bg-[#120408] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95)] ${
                    isFront
                      ? 'glow-active-project border-[#f3d57a]/75'
                      : 'border-[#d4a23f]/30'
                  }`}
                >
                  {/* Certificate Image with sudden shutter snap on active */}
                  <div className="relative h-[225px] overflow-hidden border-b border-[#d4a23f]/25 bg-white sm:h-[280px]">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain bg-[#faf8f5] p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    />

                    {!prefersReducedMotion && isFront && (
                      <motion.div
                        key={`cert-flash-${cert.id}`}
                        aria-hidden="true"
                        initial={{ opacity: 0.55 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.32 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#f3d57a]/35 via-white/25 to-transparent"
                      />
                    )}

                    <span className="absolute top-3 left-3 rounded-full border border-[#d4a23f]/45 bg-[#0a0406]/85 px-3 py-1 font-mono text-[10px] font-semibold text-[#f3d57a] backdrop-blur-md">
                      {cert.tag}
                    </span>

                    {isFront && (
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0a0406]/85 px-3 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                        <Maximize2 className="h-3 w-3 text-[#f3d57a]" />
                        Click to expand
                      </span>
                    )}
                  </div>

                  {/* Card Footer Metadata */}
                  <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                    <div className="min-w-0">
                      <h3 className="font-serif-display truncate text-lg font-bold text-white sm:text-xl">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 truncate font-mono text-xs text-[#d4a23f]">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-gold inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold"
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Deck Action Strip */}
          {activeCert && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                View Full Certificate
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerAskAI(
                    `Tell me about the ${activeCert.title} certificate`,
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a23f]/45 bg-[#120408] px-4 py-2.5 font-mono text-xs font-semibold text-[#f3d57a] transition hover:border-[#f3d57a]"
              >
                <Terminal className="h-3.5 w-3.5" />
                Ask AI
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="card-oxblood glow-active-project relative w-full max-w-3xl overflow-hidden rounded-3xl p-5 sm:p-7"
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4a23f]/45 bg-[#14060a]/90 text-[#f3d57a] transition hover:border-[#f3d57a]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-2xl border border-[#d4a23f]/30 bg-[#faf8f5]">
                <img
                  src={activeCert.image}
                  alt={`${activeCert.title} full certificate`}
                  className="max-h-[65vh] w-full object-contain p-2"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif-display text-2xl font-bold text-white">
                    {activeCert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#d4a23f]">
                    {activeCert.issuer} · {activeCert.date}
                    {activeCert.credentialId
                      ? ` · ID: ${activeCert.credentialId}`
                      : ''}
                  </p>
                </div>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
                  >
                    Verify on Credly
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
