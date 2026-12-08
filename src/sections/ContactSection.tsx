import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Mail,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { content, type SocialIconKey } from '../data/content'

const socialIconMap: Record<SocialIconKey, typeof Code2> = {
  github: Code2,
  linkedin: Briefcase,
  mail: Mail,
  globe: ArrowUpRight,
}

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      return
    }
    setSubmitted(true)
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setMessage('')
    setSubmitted(false)
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-28"
    >
      {/* Crimson-to-Oxblood Gold-Bordered Contact Banner (matches Image 4!) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="glow-card relative overflow-hidden rounded-3xl border border-[#d4a23f]/45 bg-gradient-to-r from-[#9f1239] via-[#3a0714] to-[#0e0407] p-7 shadow-[0_32px_80px_-24px_rgba(190,18,60,0.45)] sm:p-10 lg:p-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#f3d57a] uppercase">
              {content.contact.eyebrow}
            </span>

            <h2 className="font-serif-display mt-3 text-4xl leading-[1.05] font-extrabold text-white sm:text-5xl">
              {content.contact.heading}
            </h2>

            <p className="mt-4 text-sm text-[#f3e3dd]">
              <a
                href={`mailto:${content.contact.email}`}
                className="underline decoration-[#f3d57a]/50 underline-offset-4 transition hover:text-[#f3d57a]"
              >
                {content.contact.email}
              </a>{' '}
              · {content.contact.location}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d57a]/45 bg-black/30 px-3.5 py-1.5 text-xs font-semibold text-[#f3d57a] transition hover:border-[#f3d57a] hover:bg-black/50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    {content.contact.copiedEmailLabel}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {content.contact.copyEmailLabel}
                  </>
                )}
              </button>

              {content.contact.socials.map((social) => {
                const Icon = socialIconMap[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#f3d57a]/60 hover:text-[#f3d57a]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {social.label}
                  </a>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-[#f3d57a]/40 bg-[#120408]/90 p-6 sm:p-8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f3d57a] text-[#16080b]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-serif-display mt-4 text-2xl font-bold text-white">
                  {content.contact.form.successTitle}
                </h3>
                <p className="mt-2 text-sm text-[#e4d3cd]">
                  {content.contact.form.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 rounded-full border border-[#d4a23f]/50 px-5 py-2 text-xs font-semibold text-[#f3d57a] transition hover:bg-[#d4a23f]/15"
                >
                  {content.contact.form.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <input
                    id="contact-name"
                    aria-label="Your name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={content.contact.form.namePlaceholder}
                    className="w-full rounded-xl border border-[#d4a23f]/25 bg-[#0c0406]/80 px-4 py-3 text-sm text-white placeholder-[#9e8a84] transition outline-none focus:border-[#f3d57a] focus:ring-2 focus:ring-[#f3d57a]/20"
                  />
                  <input
                    id="contact-email"
                    aria-label="Your email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={content.contact.form.emailPlaceholder}
                    className="w-full rounded-xl border border-[#d4a23f]/25 bg-[#0c0406]/80 px-4 py-3 text-sm text-white placeholder-[#9e8a84] transition outline-none focus:border-[#f3d57a] focus:ring-2 focus:ring-[#f3d57a]/20"
                  />
                </div>

                <input
                  id="contact-message"
                  aria-label="Message"
                  type="text"
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={content.contact.form.messagePlaceholder}
                  className="w-full rounded-xl border border-[#d4a23f]/25 bg-[#0c0406]/80 px-4 py-3 text-sm text-white placeholder-[#9e8a84] transition outline-none focus:border-[#f3d57a] focus:ring-2 focus:ring-[#f3d57a]/20"
                />

                <button
                  type="submit"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold transition"
                >
                  {content.contact.form.submitLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
