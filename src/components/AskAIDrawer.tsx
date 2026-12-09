import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { content } from '../data/content'
import { ASK_AI_EVENT, type AskAIEventDetail } from '../utils/askAIEvent'
import { askPortfolioAI, type AIResponseAction } from '../utils/askPortfolioAI'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  followUps?: string[]
  action?: AIResponseAction
}

const INITIAL_PROMPTS = [
  'Who is S. Vidya Sagar?',
  'Dream Fitness AI Voice Coach',
  'Edunet internships & EduSimply',
  'Skills & tech stack',
]

function renderFormattedText(text: string): ReactNode[] {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g)
    return (
      <span key={lineIdx} className="block min-h-[0.75rem]">
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="font-semibold text-[#f3d57a]">
                {part.slice(2, -2)}
              </strong>
            )
          }
          return <span key={partIdx}>{part}</span>
        })}
      </span>
    )
  })
}

function createInitialMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text: `Hi! I'm **${content.hero.fullName}'s** portfolio AI. Ask me anything about his projects, Edunet internships, M.Sc/B.Sc education, skills, or availability.`,
    followUps: INITIAL_PROMPTS,
  }
}

export function AskAIDrawer() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    createInitialMessage(),
  ])

  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<number | null>(null)

  const submitQuery = useCallback((rawText: string) => {
    const query = rawText.trim()
    if (!query) {
      return
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsThinking(true)

    timerRef.current = window.setTimeout(() => {
      const reply = askPortfolioAI(query)
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: reply.answer,
        followUps: reply.followUps,
        action: reply.action,
      }
      setMessages((prev) => [...prev, assistantMsg])
      setIsThinking(false)
      timerRef.current = null
    }, 260)
  }, [])

  // Listen to global `portfolio:ask-ai` trigger events (e.g. from project cards)
  useEffect(() => {
    const handleTrigger = (event: Event) => {
      const custom = event as CustomEvent<AskAIEventDetail>
      setOpen(true)
      const prompt = custom.detail?.prompt
      if (prompt) {
        submitQuery(prompt)
      }
    }

    window.addEventListener(ASK_AI_EVENT, handleTrigger)
    return () => window.removeEventListener(ASK_AI_EVENT, handleTrigger)
  }, [submitQuery])

  // Escape key closes drawer + autofocus input on open
  useEffect(() => {
    if (!open) {
      return
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 120)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // Auto-scroll chat feed to latest message
  useEffect(() => {
    const el = scrollRef.current
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }, [messages, isThinking, open])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submitQuery(input)
  }

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    setIsThinking(false)
    setMessages([createInitialMessage()])
  }

  return (
    <>
      {/* Floating `>_ Ask AI` trigger button (positioned cleanly above mobile nav) */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setOpen(true)}
            aria-label="Open Ask AI portfolio assistant"
            className="btn-gold fixed right-4 bottom-20 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-bold shadow-[0_14px_38px_-6px_rgba(243,213,122,0.7)] md:right-6 md:bottom-6"
          >
            <Terminal className="h-4 w-4" />
            <span>Ask AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Ask AI Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="Ask AI about S. Vidya Sagar's portfolio"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="card-oxblood fixed right-3 bottom-20 left-3 z-50 flex max-h-[72vh] flex-col overflow-hidden rounded-3xl border border-[#f3d57a]/45 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:left-auto sm:w-[400px] md:right-6 md:bottom-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#d4a23f]/25 bg-gradient-to-r from-[#2c0914] via-[#18050b] to-[#120407] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#f3d57a] to-[#d49d35] text-[#16080b]">
                  <Terminal className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-serif-display text-sm font-bold text-white">
                      Ask AI
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#f3d57a]/35 bg-[#f3d57a]/10 px-2 py-0.5 font-mono text-[10px] text-[#f3d57a]">
                      <Sparkles className="h-2.5 w-2.5" />
                      Portfolio
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[#cbbab5]">
                    Grounded in Vidya Sagar&apos;s works
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Reset conversation"
                  onClick={handleReset}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d9c8c3] transition hover:border-[#f3d57a]/50 hover:text-[#f3d57a]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Close Ask AI"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d9c8c3] transition hover:border-[#f3d57a]/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-xs leading-relaxed sm:text-[13px]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user'
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                        isUser
                          ? 'bg-gradient-to-br from-[#be123c] to-[#881337] text-white shadow-[0_8px_24px_-8px_rgba(190,18,60,0.65)]'
                          : 'border border-[#d4a23f]/25 bg-[#19070d]/95 text-[#f5ece6]'
                      }`}
                    >
                      <div className="space-y-1">{renderFormattedText(msg.text)}</div>

                      {msg.action && (
                        <div className="mt-3 border-t border-[#d4a23f]/20 pt-2.5">
                          <a
                            href={msg.action.href}
                            target={msg.action.external ? '_blank' : undefined}
                            rel={msg.action.external ? 'noreferrer' : undefined}
                            download={msg.action.download}
                            onClick={() => {
                              if (!msg.action?.external && !msg.action?.download) {
                                setOpen(false)
                              }
                            }}
                            className="btn-gold inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold"
                          >
                            {msg.action.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>

                    {msg.followUps && msg.followUps.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.followUps.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => submitQuery(chip)}
                            className="rounded-full border border-[#d4a23f]/35 bg-[#16060b] px-3 py-1 font-mono text-[11px] text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-[#260912]"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              {isThinking && (
                <div className="flex items-start">
                  <div className="rounded-2xl border border-[#d4a23f]/25 bg-[#19070d] px-4 py-2.5 font-mono text-xs text-[#f3d57a]">
                    <span className="animate-pulse">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2 border-t border-[#d4a23f]/25 bg-[#0e0407] px-3.5 py-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, skills, internships..."
                className="min-w-0 flex-1 rounded-full border border-[#d4a23f]/30 bg-[#18070c] px-4 py-2 text-xs text-white placeholder-[#9e8a84] outline-none focus:border-[#f3d57a]"
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={!input.trim() || isThinking}
                className="btn-gold inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition disabled:opacity-45"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
