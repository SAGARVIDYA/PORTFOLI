import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FolderOpen,
  Maximize2,
  Pause,
  Play,
  Terminal,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { triggerAskAI } from '../utils/askAIEvent'

const AUTO_ADVANCE_SECONDS = 15

export function CertificatesSection() {
  const certs = content.certificates.items
  const prefersReducedMotion = usePrefersReducedMotion()

  const [activeIndex, setActiveIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(AUTO_ADVANCE_SECONDS)
  const [isHoverPaused, setIsHoverPaused] = useState(false)
  const [isManualPaused, setIsManualPaused] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const total = certs.length
  const activeCert = certs[activeIndex]
  const timerPaused =
    prefersReducedMotion ||
    isHoverPaused ||
    isManualPaused ||
    lightboxOpen ||
    total <= 1

  // 15-second countdown timer advancing to the next certificate one by one
  useEffect(() => {
    if (timerPaused) {
      return
    }

    const tick = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setActiveIndex((idx) => (idx + 1) % total)
          return AUTO_ADVANCE_SECONDS
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(tick)
  }, [timerPaused, total])

  const selectCertificate = (index: number) => {
    setActiveIndex(index)
    setSecondsLeft(AUTO_ADVANCE_SECONDS)
  }

  const handlePrev = () => {
    selectCertificate((activeIndex - 1 + total) % total)
  }

  const handleNext = () => {
    selectCertificate((activeIndex + 1) % total)
  }

  const progressPercent =
    ((AUTO_ADVANCE_SECONDS - secondsLeft) / AUTO_ADVANCE_SECONDS) * 100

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

        <div className="flex flex-wrap items-center gap-2.5">
          {/* 15s Timer Pill + Pause/Play */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a23f]/35 bg-[#14060a] px-3.5 py-2 font-mono text-xs text-[#f3d57a]">
            <Clock className="h-3.5 w-3.5 text-[#f3d57a]" />
            <span className="tabular-nums">
              {timerPaused ? 'Paused' : `Next in ${secondsLeft}s`}
            </span>
            <button
              type="button"
              aria-label={isManualPaused ? 'Resume 15s timer' : 'Pause 15s timer'}
              onClick={() => setIsManualPaused((prev) => !prev)}
              className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#d4a23f]/35 bg-black/30 text-[#f3d57a] transition hover:border-[#f3d57a]"
            >
              {isManualPaused ? (
                <Play className="h-2.5 w-2.5" />
              ) : (
                <Pause className="h-2.5 w-2.5" />
              )}
            </button>
          </div>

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
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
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
                onClick={() => selectCertificate(idx)}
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

        {/* Right Interactive Folder Vault + One-by-One Emerging Certificate Stack */}
        <div className="relative flex flex-col items-center lg:col-span-7">
          <div className="relative w-full max-w-[540px] pt-10">
            {/* Folder Top Tab (protruding left tab) */}
            <div className="relative z-0 ml-4 inline-flex items-center gap-2 rounded-t-2xl border border-b-0 border-[#d4a23f]/45 bg-gradient-to-r from-[#2c0914] to-[#1a060c] px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#f3d57a] uppercase">
              <FolderOpen className="h-3.5 w-3.5 text-[#f3d57a]" />
              <span>
                Credentials Folder · {String(total).padStart(2, '0')} Files
              </span>
            </div>

            {/* Folder Outer Back Cover */}
            <div className="relative rounded-3xl rounded-tl-none border border-[#d4a23f]/45 bg-gradient-to-b from-[#1f070e] via-[#130408] to-[#0c0305] p-4 pt-6 shadow-[0_34px_80px_-20px_rgba(0,0,0,0.95)] sm:p-6 sm:pt-8">
              {/* Inner Card Stack Emerging from Folder */}
              <div className="relative h-[325px] w-full [perspective:1200px] sm:h-[375px]">
                {certs.map((cert, idx) => {
                  const offset = (idx - activeIndex + total) % total
                  const isFront = offset === 0

                  if (offset > 3) {
                    return null
                  }

                  return (
                    <motion.div
                      key={cert.id}
                      onClick={() => {
                        if (isFront) {
                          setLightboxOpen(true)
                        } else {
                          selectCertificate(idx)
                        }
                      }}
                      initial={false}
                      animate={{
                        y: isFront ? -18 : offset * 10,
                        x: isFront ? 0 : offset * 4,
                        scale: isFront ? 1 : 1 - offset * 0.04,
                        rotateX: isFront ? 0 : 4,
                        rotateZ: isFront ? 0 : offset % 2 === 1 ? 1.5 : -1.5,
                        opacity: isFront ? 1 : Math.max(0.35, 1 - offset * 0.24),
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 220,
                        damping: 22,
                      }}
                      style={{
                        zIndex: total - offset,
                        transformOrigin: 'center bottom',
                      }}
                      className={`group absolute inset-x-0 top-0 bottom-6 cursor-pointer overflow-hidden rounded-2xl border bg-[#120408] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] ${
                        isFront
                          ? 'glow-active-project border-[#f3d57a]/80'
                          : 'border-[#d4a23f]/30'
                      }`}
                    >
                      <div className="relative h-[215px] overflow-hidden border-b border-[#d4a23f]/25 bg-[#faf8f5] sm:h-[260px]">
                        <img
                          src={cert.image}
                          alt={`${cert.title} certificate from ${cert.issuer}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                        />

                        {!prefersReducedMotion && isFront && (
                          <motion.div
                            key={`folder-flash-${cert.id}`}
                            aria-hidden="true"
                            initial={{ opacity: 0.55 }}
                            animate={{ opacity: 0 }}
                            transition={{ duration: 0.35 }}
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

                      <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                        <div className="min-w-0">
                          <h3 className="font-serif-display truncate text-base font-bold text-white sm:text-lg">
                            {cert.title}
                          </h3>
                          <p className="mt-0.5 truncate font-mono text-[11px] text-[#d4a23f]">
                            {cert.issuer} · {cert.date}
                          </p>
                        </div>

                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn-gold inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 font-mono text-[11px] font-bold"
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

              {/* Front Folder Lower Pocket Lip + Live 15s Timer Progress */}
              <div className="relative z-30 -mx-4 -mb-4 mt-1 rounded-b-3xl border-t border-[#f3d57a]/45 bg-gradient-to-r from-[#2c0914] via-[#1c060c] to-[#140409] px-5 py-3.5 shadow-[0_-12px_30px_rgba(0,0,0,0.65)] sm:-mx-6 sm:-mb-6 sm:px-6">
                <div className="flex items-center justify-between gap-3 text-[11px]">
                  <span className="font-mono font-semibold tracking-wider text-[#f3d57a] uppercase">
                    File {String(activeIndex + 1).padStart(2, '0')} of{' '}
                    {String(total).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[#e5d5cf] tabular-nums">
                    {timerPaused
                      ? 'Timer paused'
                      : `Auto-next in ${secondsLeft}s`}
                  </span>
                </div>

                {/* Smooth 15-second progress bar */}
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/45">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#f3d57a] via-[#ea6b52] to-[#e11d48] transition-[width] duration-700 ease-linear"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Folder Actions */}
          {activeCert && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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
