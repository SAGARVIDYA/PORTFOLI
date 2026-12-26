import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Terminal,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeader } from '../components/SectionHeader'
import { content, type ProjectItem } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { triggerAskAI } from '../utils/askAIEvent'
import { subscribeOpenCaseStudy } from '../utils/audioEvents'

export function ProjectsSection() {
  const projects = content.projects.items
  const prefersReducedMotion = usePrefersReducedMotion()

  // Default centered card is index 0 ("Dream Fitness AI Voice Coach")
  const [activeIndex, setActiveIndex] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null,
  )
  const [lightboxImgError, setLightboxImgError] = useState(false)
  const [failedModalId, setFailedModalId] = useState<string | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)

  const total = projects.length
  const activeProject = projects[activeIndex]
  const modalImgError = Boolean(activeProject) && failedModalId === activeProject.id

  // Gentle auto-advance across the 3D carousel (pauses on hover, modals, audio playback, or reduced motion)
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isPaused ||
      modalOpen ||
      lightboxProject !== null ||
      isAudioPlaying
    ) {
      return
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 5600)
    return () => window.clearInterval(timer)
  }, [
    isAudioPlaying,
    isPaused,
    lightboxProject,
    modalOpen,
    prefersReducedMotion,
    total,
  ])

  // Escape key closes full-screen screenshot lightbox and case study modal
  useEffect(() => {
    if (!modalOpen && !lightboxProject) {
      return
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxProject(null)
        setModalOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxProject, modalOpen])

  // Open a project's case study modal when triggered from VoicePopup
  useEffect(() => {
    return subscribeOpenCaseStudy((projectId) => {
      const idx = projects.findIndex((p) => p.id === projectId)
      if (idx !== -1) {
        setIsAudioPlaying(false)
        setActiveIndex(idx)
        setLightboxProject(null)
        setModalOpen(true)
      }
    })
  }, [projects])

  const getPosition = (
    idx: number,
  ): 'left' | 'center' | 'right' | 'hidden' => {
    if (idx === activeIndex) {
      return 'center'
    }
    const prevIdx = (activeIndex - 1 + total) % total
    const nextIdx = (activeIndex + 1) % total
    if (idx === prevIdx) {
      return 'left'
    }
    if (idx === nextIdx) {
      return 'right'
    }
    return 'hidden'
  }

  const handlePrev = () => {
    setIsAudioPlaying(false)
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setIsAudioPlaying(false)
    setActiveIndex((prev) => (prev + 1) % total)
  }

  const handleSelectIndex = (idx: number) => {
    if (idx !== activeIndex) {
      setIsAudioPlaying(false)
      setActiveIndex(idx)
    }
  }

  const prevIdx = (activeIndex - 1 + total) % total
  const nextIdx = (activeIndex + 1) % total
  const orderedIndices = [prevIdx, activeIndex, nextIdx]

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={content.projects.eyebrow}
          heading={content.projects.heading}
          subheading={content.projects.subheading}
        />

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Previous project"
            onClick={handlePrev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a23f]/35 bg-[#14060a] text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#1f0910] hover:shadow-[0_0_20px_-4px_rgba(243,213,122,0.5)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={handleNext}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a23f]/35 bg-[#14060a] text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#1f0910] hover:shadow-[0_0_20px_-4px_rgba(243,213,122,0.5)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Showcase Stage */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative mt-14 pb-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e11d48]/25 blur-[110px]"
        />

        <div
          aria-hidden="true"
          className="bg-perspective-floor pointer-events-none absolute inset-x-0 bottom-0 h-28 opacity-80 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,#000_30%,transparent_100%)]"
        />

        <div className="relative z-10 flex items-center justify-center gap-4 [perspective:1200px] lg:gap-8">
          {orderedIndices.map((idx) => (
            <ProjectCard
              key={projects[idx].id}
              project={projects[idx]}
              position={getPosition(idx)}
              onSelect={() => handleSelectIndex(idx)}
              onOpenLightbox={(proj) => {
                setLightboxImgError(false)
                setLightboxProject(proj)
              }}
              onAudioPlayChange={
                idx === activeIndex ? setIsAudioPlaying : undefined
              }
            />
          ))}
        </div>

        {/* Dots indicator */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              aria-label={`Select ${proj.title}`}
              onClick={() => handleSelectIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex
                  ? 'w-7 bg-gradient-to-r from-[#f3d57a] to-[#e11d48] shadow-[0_0_12px_rgba(243,213,122,0.7)]'
                  : 'w-2 bg-[#d4a23f]/30 hover:bg-[#d4a23f]/60'
              }`}
            />
          ))}
        </div>

        {/* Centered CTA buttons */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-gold rounded-full px-7 py-3 text-sm font-bold transition"
          >
            {content.projects.primaryActionLabel}
          </button>

          {activeProject?.liveUrl && (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="glow-card inline-flex items-center gap-2 rounded-full border border-[#f3d57a]/55 bg-[#1b0b07] px-6 py-3 text-sm font-semibold text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#2a120a]"
            >
              <ArrowUpRight className="h-4 w-4" />
              Live Demo
            </a>
          )}

          {activeProject?.repoUrl && (
            <a
              href={activeProject.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="glow-card inline-flex items-center gap-2 rounded-full border border-[#d4a23f]/45 bg-[#120408] px-6 py-3 text-sm font-semibold text-[#f5ece6] transition hover:border-[#f3d57a] hover:bg-[#1d080e]"
            >
              <Code2 className="h-4 w-4 text-[#f3d57a]" />
              {content.projects.repoActionLabel}
            </a>
          )}

          {activeProject && (
            <button
              type="button"
              onClick={() =>
                triggerAskAI(`Tell me about ${activeProject.title}`)
              }
              className="glow-card inline-flex items-center gap-2 rounded-full border border-[#d4a23f]/45 bg-[#120408] px-5 py-3 font-mono text-xs font-semibold text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#1d080e]"
            >
              <Terminal className="h-3.5 w-3.5" />
              Ask AI
            </button>
          )}
        </div>
      </motion.div>

      {/* Full-Screen Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxProject.title} full-screen preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(event) => event.stopPropagation()}
              className="card-oxblood glow-active-project relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 p-4 sm:p-6"
            >
              <button
                type="button"
                aria-label="Close full-screen screenshot"
                onClick={() => setLightboxProject(null)}
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a23f]/50 bg-[#14060a]/90 text-[#f3d57a] backdrop-blur-md transition hover:border-[#f3d57a]"
              >
                <X className="h-4 w-4" />
              </button>

              {lightboxProject.image && !lightboxImgError ? (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0a0406] shadow-[0_0_40px_-10px_rgba(243,213,122,0.35)]">
                  <img
                    src={lightboxProject.image}
                    alt={`${lightboxProject.title} full-screen screenshot`}
                    onError={() => setLightboxImgError(true)}
                    style={{ filter: 'brightness(1.1) contrast(1.05)' }}
                    className="max-h-[75vh] w-full object-contain object-top"
                  />
                </div>
              ) : (
                <div className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-[#210912] via-[#13050a] to-[#0a0406] p-8">
                  <span className="font-mono text-xs text-[#f3d57a]">
                    {lightboxProject.year}
                  </span>
                  <div>
                    <h3 className="font-serif-display text-3xl font-bold text-white">
                      {lightboxProject.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {lightboxProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-xs text-[#f5ece6]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-white sm:text-2xl">
                    {lightboxProject.title}
                  </h3>
                  <p className="font-mono text-xs text-[#d4a23f]">
                    {lightboxProject.category} · {lightboxProject.year} · Press
                    Esc to close
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case Study Drawer / Modal */}
      <AnimatePresence>
        {modalOpen && activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="card-oxblood glow-active-project relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4a23f]/45 bg-[#1a070d]/90 text-[#f3d57a] backdrop-blur-md transition hover:border-[#f3d57a]"
              >
                <X className="h-4 w-4" />
              </button>

              {activeProject.image && !modalImgError && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(0 0 100% 0)', scale: 1.1 }
                  }
                  animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-5 overflow-hidden rounded-2xl border border-white/15 bg-[#0a0406]"
                >
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailedModalId(activeProject.id)}
                    style={{ filter: 'brightness(1.1) contrast(1.05)' }}
                    className="h-48 w-full object-cover object-top sm:h-56"
                  />
                </motion.div>
              )}

              <span className="font-mono text-[11px] tracking-[0.22em] text-[#d4a23f] uppercase">
                {activeProject.category} · {activeProject.year}
              </span>

              <h3 className="font-serif-display mt-2 text-3xl font-extrabold text-white">
                {activeProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#d9c8c3] sm:text-base">
                {activeProject.summary}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#e8d9d4]">
                {activeProject.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f3d57a]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#d4a23f]/35 bg-[#1b070d] px-3 py-1 text-xs font-medium text-[#f5ece6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(activeProject.liveUrl || activeProject.repoUrl) && (
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#d4a23f]/20 pt-5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        activeProject.liveUrl
                          ? 'inline-flex items-center gap-2 rounded-full border border-[#d4a23f]/45 bg-[#1b070d] px-5 py-2.5 text-xs font-semibold text-[#f5ece6] transition hover:border-[#f3d57a]'
                          : 'btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold'
                      }
                    >
                      <Code2 className="h-4 w-4" />
                      {activeProject.liveUrl ? 'Source Code' : 'View on GitHub'}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false)
                      triggerAskAI(`Tell me about ${activeProject.title}`)
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d4a23f]/45 bg-[#1b070d] px-5 py-2.5 font-mono text-xs font-semibold text-[#f3d57a] transition hover:border-[#f3d57a]"
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    Ask AI
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
