import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Mic, Pause, Play, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { content } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import {
  notifyAudioStart,
  subscribeAudioStart,
  triggerOpenCaseStudy,
} from '../utils/audioEvents'

type VoiceLang = 'ta' | 'en'

const SESSION_KEY = 'vidya_sagar_voice_popup_seen'
const WAVEFORM_BARS = 40
const STATIC_WAVE_BARS = Array.from({ length: WAVEFORM_BARS }, (_, i) =>
  Math.round(28 + Math.sin(i * 0.52) * 22 + ((i * 17) % 24)),
)

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00'
  }
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function VoicePopup() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const demo = content.voiceDemo

  const [isOpen, setIsOpen] = useState(false)
  const [hasDismissedOnce, setHasDismissedOnce] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {
      return false
    }
  })

  const [lang, setLang] = useState<VoiceLang>('ta')
  const [availableMap, setAvailableMap] = useState<Record<VoiceLang, boolean>>({
    ta: true,
    en: true,
  })
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const modalRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null)
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])
  const rafRef = useRef<number>(0)

  const activeLanguage = demo.languages[lang]
  const activeCaption = demo.captions[lang].trim()

  // Verify both WAV files exist and aren't HTML SPA fallback responses
  useEffect(() => {
    let cancelled = false

    async function verifyAudioFiles() {
      const checkFile = async (url: string): Promise<boolean> => {
        try {
          const res = await fetch(url, { method: 'HEAD' })
          const ct = res.headers.get('content-type') ?? ''
          return res.ok && !ct.includes('text/html')
        } catch {
          return false
        }
      }

      const [taOk, enOk] = await Promise.all([
        checkFile(demo.languages.ta.src),
        checkFile(demo.languages.en.src),
      ])

      if (!cancelled) {
        setAvailableMap({ ta: taOk, en: enOk })
      }
    }

    void verifyAudioFiles()
    return () => {
      cancelled = true
    }
  }, [demo.languages.en.src, demo.languages.ta.src])

  // Auto-open ~4 seconds after page load, once per browser session (never autoplays audio)
  useEffect(() => {
    let alreadySeen = false
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {
      alreadySeen = false
    }

    if (alreadySeen) {
      return
    }

    const timer = window.setTimeout(() => {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null
      setIsOpen(true)
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage errors in restricted environments
      }
    }, 4000)

    return () => window.clearTimeout(timer)
  }, [])

  const cleanupAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setIsPlaying(false)
    setCurrentTime(0)
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close()
    }
    audioCtxRef.current = null
    analyserRef.current = null
    sourceNodeRef.current = null
  }, [])

  const handleClose = useCallback(() => {
    cleanupAudio()
    setIsOpen(false)
    setHasDismissedOnce(true)
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => {
      previousFocusRef.current?.focus()
    }, 30)
  }, [cleanupAudio])

  const handleOpen = () => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    setIsOpen(true)
  }

  // Single-audio mutex: pause popup if card player starts playing
  useEffect(() => {
    return subscribeAudioStart('voice-popup', () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      setIsPlaying(false)
    })
  }, [])

  // Clean up audio and AudioContext on unmount
  useEffect(() => {
    return () => {
      cleanupAudio()
    }
  }, [cleanupAudio])

  // Focus trap + Escape key handling when modal is open
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const modalEl = modalRef.current
    const focusTimer = window.setTimeout(() => {
      if (!modalEl) {
        return
      }
      const focusables = modalEl.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      focusables[0]?.focus()
    }, 60)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleClose()
        return
      }

      if (event.key === 'Tab' && modalEl) {
        const focusables = Array.from(
          modalEl.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (focusables.length === 0) {
          return
        }
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleClose, isOpen])

  // Web Audio API AnalyserNode live waveform (40 bars) + idle breathing animation
  useEffect(() => {
    if (!isOpen) {
      return
    }

    if (prefersReducedMotion) {
      barRefs.current.forEach((bar, i) => {
        if (bar) {
          bar.style.height = `${STATIC_WAVE_BARS[i]}%`
        }
      })
      return
    }

    let running = true
    const freqBuffer = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null

    const animate = (now: number) => {
      if (!running) {
        return
      }
      const analyser = analyserRef.current
      if (isPlaying && analyser && freqBuffer) {
        analyser.getByteFrequencyData(freqBuffer)
        const step = Math.max(1, Math.floor(freqBuffer.length / WAVEFORM_BARS))
        for (let i = 0; i < WAVEFORM_BARS; i++) {
          const idx = Math.min(freqBuffer.length - 1, i * step)
          const value = freqBuffer[idx] ?? 0
          const pct = Math.max(16, Math.min(100, 14 + (value / 255) * 86))
          const bar = barRefs.current[i]
          if (bar) {
            bar.style.height = `${pct}%`
          }
        }
      } else {
        const t = now * 0.0022
        for (let i = 0; i < WAVEFORM_BARS; i++) {
          const pct = 28 + Math.sin(t + i * 0.36) * 14
          const bar = barRefs.current[i]
          if (bar) {
            bar.style.height = `${pct}%`
          }
        }
      }
      rafRef.current = window.requestAnimationFrame(animate)
    }

    rafRef.current = window.requestAnimationFrame(animate)
    return () => {
      running = false
      window.cancelAnimationFrame(rafRef.current)
    }
  }, [isOpen, isPlaying, prefersReducedMotion])

  const ensureWebAudio = async (audio: HTMLAudioElement) => {
    if (typeof window === 'undefined' || !window.AudioContext) {
      return
    }
    if (!audioCtxRef.current) {
      const ctx = new window.AudioContext()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 128
      analyser.smoothingTimeConstant = 0.78
      const source = ctx.createMediaElementSource(audio)
      source.connect(analyser)
      analyser.connect(ctx.destination)
      audioCtxRef.current = ctx
      analyserRef.current = analyser
      sourceNodeRef.current = source
    }
    if (audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume()
    }
  }

  const handleTogglePlay = async () => {
    const audio = audioRef.current
    if (!audio || !availableMap[lang]) {
      return
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        notifyAudioStart('voice-popup')
        await ensureWebAudio(audio)
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  const handleSwitchLanguage = (nextLang: VoiceLang) => {
    if (nextLang === lang) {
      return
    }
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setLang(nextLang)
  }

  const handleSeek = (event: MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width),
    )
    audio.currentTime = ratio * duration
    setCurrentTime(audio.currentTime)
  }

  const handleSeeCaseStudy = () => {
    handleClose()
    const section = document.getElementById('projects')
    section?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    window.setTimeout(() => {
      triggerOpenCaseStudy(demo.projectId)
    }, 180)
  }

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0
  const anyAudioAvailable = availableMap.ta || availableMap.en

  if (!anyAudioAvailable) {
    return null
  }

  return (
    <>
      {/* Centered Voice Demo Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-lg"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Hear my work: ${demo.badgeLabel}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.92, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 12 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className={`card-oxblood relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#f3d57a]/55 p-6 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:p-8 ${
                prefersReducedMotion ? '' : 'glow-active-project'
              }`}
            >
              {/* Close X */}
              <button
                type="button"
                aria-label="Close voice demo"
                onClick={handleClose}
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4a23f]/40 bg-[#18060c] text-[#f3d57a] transition hover:border-[#f3d57a] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Top Mic Label */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f3d57a]/40 bg-[#260912]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#f3d57a]">
                <Mic className="h-3.5 w-3.5 text-[#e11d48]" />
                <span>{demo.badgeLabel}</span>
              </div>

              <h2 className="font-serif-display mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                {demo.heading}
              </h2>
              <p className="mt-1.5 text-sm text-[#d9c8c3]">{demo.subtitle}</p>

              {/* Language Toggle Pills with Matching Coach Portrait */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {(['ta', 'en'] as const).map((code) => {
                  const item = demo.languages[code]
                  const selected = lang === code
                  const enabled = availableMap[code]
                  if (!enabled) {
                    return null
                  }

                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleSwitchLanguage(code)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        selected
                          ? 'border-[#f3d57a] bg-gradient-to-r from-[#be123c] to-[#881337] text-white shadow-[0_0_24px_-6px_rgba(225,29,72,0.75)]'
                          : 'border-[#d4a23f]/35 bg-[#15050a] text-[#e5d5cf] hover:border-[#f3d57a]/70'
                      }`}
                    >
                      <img
                        src={item.avatar}
                        alt={item.coachLabel}
                        className="h-6 w-6 rounded-full border border-[#f3d57a]/60 object-cover object-top"
                      />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Hidden Audio Element (no autoplay) */}
              <audio
                ref={audioRef}
                src={activeLanguage.src}
                preload="metadata"
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) =>
                  setCurrentTime(e.currentTarget.currentTime)
                }
                onEnded={() => {
                  setIsPlaying(false)
                  setCurrentTime(0)
                }}
                onError={() => {
                  setIsPlaying(false)
                  setAvailableMap((prev) => ({ ...prev, [lang]: false }))
                }}
              />

              {/* Big Circular Play/Pause + Live 40-Bar Web Audio Waveform */}
              <div className="mt-6 rounded-2xl border border-[#d4a23f]/30 bg-[#120408]/95 p-4 sm:p-5">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    {isPlaying && !prefersReducedMotion && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-1.5 animate-ping rounded-full bg-[#f3d57a]/35"
                      />
                    )}
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={
                        isPlaying
                          ? `Pause ${activeLanguage.label} voice sample`
                          : `Play ${activeLanguage.label} voice sample`
                      }
                      className="btn-gold relative inline-flex h-14 w-14 items-center justify-center rounded-full transition"
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="ml-0.5 h-6 w-6" />
                      )}
                    </button>
                  </div>

                  {/* 40-bar live AnalyserNode waveform */}
                  <div
                    aria-hidden="true"
                    className="flex h-14 flex-1 items-center justify-between gap-[2px] rounded-xl border border-white/10 bg-black/35 px-3 py-2"
                  >
                    {STATIC_WAVE_BARS.map((heightPct, idx) => (
                      <span
                        key={idx}
                        ref={(el) => {
                          barRefs.current[idx] = el
                        }}
                        className={`w-[2.5px] rounded-full transition-colors duration-200 ${
                          isPlaying
                            ? 'bg-gradient-to-t from-[#e11d48] via-[#ea6b52] to-[#f3d57a]'
                            : 'bg-[#d4a23f]/55'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Seekable Progress Bar */}
                <div className="mt-4">
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Audio playback progress"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration || 100)}
                    aria-valuenow={Math.round(currentTime)}
                    onClick={handleSeek}
                    onKeyDown={(e) => {
                      const audio = audioRef.current
                      if (!audio || !duration) {
                        return
                      }
                      if (e.key === 'ArrowRight') {
                        audio.currentTime = Math.min(duration, currentTime + 1)
                        setCurrentTime(audio.currentTime)
                      } else if (e.key === 'ArrowLeft') {
                        audio.currentTime = Math.max(0, currentTime - 1)
                        setCurrentTime(audio.currentTime)
                      }
                    }}
                    className="h-2 w-full cursor-pointer overflow-hidden rounded-full bg-white/15"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#f3d57a] via-[#ea6b52] to-[#e11d48] transition-[width] duration-100"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#cbbab5] tabular-nums">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Caption Area (only visible when non-empty in content.ts) */}
                {activeCaption && (
                  <p className="mt-3 rounded-xl border border-[#d4a23f]/25 bg-black/30 px-3.5 py-2.5 text-xs leading-relaxed text-[#f5ece6]">
                    {activeCaption}
                  </p>
                )}
              </div>

              {/* Three Stat Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {demo.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#d4a23f]/35 bg-[#1b070d] px-3 py-1 font-mono text-[11px] font-medium text-[#f3d57a]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              {/* Footer Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#d4a23f]/20 pt-5">
                <button
                  type="button"
                  onClick={handleSeeCaseStudy}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition"
                >
                  <span>{demo.caseStudyLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full border border-[#d4a23f]/40 bg-[#14060a] px-5 py-2.5 text-xs font-semibold text-[#f5ece6] transition hover:border-[#f3d57a]"
                >
                  {demo.closeLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reopen Floating Pill at Bottom-Left (never overlaps Ask AI on bottom-right or mobile nav) */}
      <AnimatePresence>
        {!isOpen && hasDismissedOnce && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleOpen}
            aria-label="Hear my work: open Dream Fitness voice demo"
            className="card-touch-crimson fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-4 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-semibold text-[#f3d57a] shadow-[0_12px_32px_-6px_rgba(225,29,72,0.6)] md:bottom-6 md:left-6"
          >
            {/* Animated Mini-Waveform Icon */}
            <span
              aria-hidden="true"
              className="inline-flex h-4 items-center gap-[2px]"
            >
              {[45, 95, 65, 85].map((pct, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleY: [0.4, 1, 0.5, 0.9, 0.4] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 1.1,
                          repeat: Infinity,
                          delay: idx * 0.14,
                          ease: 'easeInOut',
                        }
                  }
                  className="w-[2px] origin-center rounded-full bg-[#f3d57a]"
                  style={{ height: `${pct}%` }}
                />
              ))}
            </span>
            <span>{demo.reopenPillLabel}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
