import { motion } from 'framer-motion'
import { Pause, Play, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { type ProjectAudioSample } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface ProjectAudioPlayerProps {
  src: string
  samples?: ProjectAudioSample[]
  onPlayStateChange?: (playing: boolean) => void
}

const WAVEFORM_HEIGHTS = [42, 85, 58, 100, 68, 90, 48]

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00'
  }
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function ProjectAudioPlayer({
  src,
  samples,
  onPlayStateChange,
}: ProjectAudioPlayerProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [activeSampleIdx, setActiveSampleIdx] = useState(0)
  const activeSrc = samples?.[activeSampleIdx]?.src ?? src

  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const audioRef = useRef<HTMLAudioElement>(null)

  // Verify the audio file actually exists and isn't an HTML SPA rewrite fallback
  useEffect(() => {
    let cancelled = false

    async function checkAvailability() {
      try {
        const res = await fetch(activeSrc, { method: 'HEAD' })
        const contentType = res.headers.get('content-type') ?? ''
        if (!cancelled) {
          setIsAvailable(res.ok && !contentType.includes('text/html'))
        }
      } catch {
        if (!cancelled) {
          setIsAvailable(false)
        }
      }
    }

    void checkAvailability()

    return () => {
      cancelled = true
    }
  }, [activeSrc])

  useEffect(() => {
    onPlayStateChange?.(isPlaying)
  }, [isPlaying, onPlayStateChange])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) {
      return
    }
    audio.pause()
    audio.currentTime = 0
  }, [activeSrc])

  if (isAvailable !== true) {
    return null
  }

  const togglePlay = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    const audio = audioRef.current
    if (!audio) {
      return
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  const handleSeek = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation()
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

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mt-4 rounded-2xl border border-[#f3d57a]/45 bg-gradient-to-r from-[#240911]/95 via-[#18050b]/95 to-[#120408]/95 p-3 shadow-[0_10px_28px_-10px_rgba(243,213,122,0.35)]"
    >
      <audio
        ref={audioRef}
        src={activeSrc}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false)
          setCurrentTime(0)
        }}
        onError={() => {
          setIsPlaying(false)
          setIsAvailable(false)
        }}
      />

      {/* Highlighted Header + Sample Switcher */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d57a]/40 bg-[#f3d57a]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f3d57a]">
          <Volume2 className="h-3 w-3" />
          TTS Audio Demo
        </span>

        {samples && samples.length > 1 && (
          <div className="flex items-center gap-1">
            {samples.map((sample, idx) => (
              <button
                key={sample.src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsPlaying(false)
                  setCurrentTime(0)
                  setActiveSampleIdx(idx)
                }}
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                  idx === activeSampleIdx
                    ? 'bg-[#f3d57a] text-[#16080b]'
                    : 'border border-white/15 bg-white/[0.04] text-[#d9c8c3] hover:text-white'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Controls + Waveform + Progress */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause TTS audio' : 'Play TTS audio'}
          className="btn-gold inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5" />
          )}
        </button>

        {/* Progress Bar */}
        <div className="min-w-0 flex-1">
          <div
            role="progressbar"
            aria-valuenow={Math.round(progressPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            onClick={handleSeek}
            className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/15"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f3d57a] via-[#ea6b52] to-[#e11d48] transition-[width] duration-100"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-[#cbbab5] tabular-nums">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Small Animated Waveform */}
        <div
          aria-hidden="true"
          className="flex h-6 shrink-0 items-center gap-[3px]"
        >
          {WAVEFORM_HEIGHTS.map((heightPct, idx) => (
            <motion.span
              key={idx}
              animate={
                isPlaying && !prefersReducedMotion
                  ? {
                      scaleY: [0.35, 1, 0.45, 0.9, 0.35],
                    }
                  : { scaleY: 0.45 }
              }
              transition={
                isPlaying && !prefersReducedMotion
                  ? {
                      duration: 0.75 + (idx % 3) * 0.16,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.08,
                    }
                  : { duration: 0.2 }
              }
              className={`w-[2.5px] origin-center rounded-full ${
                isPlaying ? 'bg-[#f3d57a]' : 'bg-[#d4a23f]/55'
              }`}
              style={{ height: `${heightPct}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
