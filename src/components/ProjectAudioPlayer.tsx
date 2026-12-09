import { Pause, Play, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { type ProjectAudioSample } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { notifyAudioStart, subscribeAudioStart } from '../utils/audioEvents'

interface ProjectAudioPlayerProps {
  src: string
  samples?: ProjectAudioSample[]
  onPlayStateChange?: (playing: boolean) => void
}

const BAR_COUNT = 24
const STATIC_PROFILE = Array.from({ length: BAR_COUNT }, (_, i) =>
  Math.round(30 + Math.sin(i * 0.65) * 20 + ((i * 19) % 24)),
)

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
  const audioCtxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null)
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])
  const rafRef = useRef<number>(0)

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

  // Single-audio mutex: pause card player if VoicePopup starts playing
  useEffect(() => {
    return subscribeAudioStart('project-card', () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      setIsPlaying(false)
    })
  }, [])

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

  // Real Web Audio AnalyserNode waveform when playing, gentle breathing when idle, static when reduced motion
  useEffect(() => {
    if (prefersReducedMotion) {
      barRefs.current.forEach((bar, i) => {
        if (bar) {
          bar.style.height = `${STATIC_PROFILE[i]}%`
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
        const step = Math.max(1, Math.floor(freqBuffer.length / BAR_COUNT))
        for (let i = 0; i < BAR_COUNT; i++) {
          const val = freqBuffer[Math.min(freqBuffer.length - 1, i * step)] ?? 0
          const pct = Math.max(20, Math.min(100, 18 + (val / 255) * 82))
          const bar = barRefs.current[i]
          if (bar) {
            bar.style.height = `${pct}%`
          }
        }
      } else {
        const t = now * 0.0024
        for (let i = 0; i < BAR_COUNT; i++) {
          const wave = Math.sin(t + i * 0.42) * 14 + 34
          const bar = barRefs.current[i]
          if (bar) {
            bar.style.height = `${wave}%`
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
  }, [isPlaying, prefersReducedMotion])

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close()
      }
      audioCtxRef.current = null
      analyserRef.current = null
      sourceNodeRef.current = null
    }
  }, [])

  if (isAvailable !== true) {
    return null
  }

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
        notifyAudioStart('project-card')
        await ensureWebAudio(audio)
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

      {/* Live 24-bar Analyser Waveform */}
      <div
        aria-hidden="true"
        className="mb-2.5 flex h-7 items-center justify-between gap-[2px] rounded-xl border border-white/10 bg-black/30 px-2.5 py-1"
      >
        {STATIC_PROFILE.map((heightPct, idx) => (
          <span
            key={idx}
            ref={(el) => {
              barRefs.current[idx] = el
            }}
            className={`w-[2.5px] rounded-full transition-colors duration-200 ${
              isPlaying
                ? 'bg-gradient-to-t from-[#e11d48] to-[#f3d57a]'
                : 'bg-[#d4a23f]/55'
            }`}
            style={{ height: `${heightPct}%` }}
          />
        ))}
      </div>

      {/* Controls + Progress */}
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
      </div>
    </div>
  )
}
