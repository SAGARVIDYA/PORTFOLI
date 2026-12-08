import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  AtSign,
  Briefcase,
  Check,
  Clock,
  Code2,
  Copy,
  Globe,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { content, type SocialIconKey } from '../data/content'

const socialIconMap: Record<SocialIconKey, typeof Code2> = {
  github: Code2,
  linkedin: Briefcase,
  twitter: AtSign,
  mail: Mail,
  globe: Globe,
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
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <SectionHeader
        eyebrow={content.contact.eyebrow}
        heading={content.contact.heading}
        subheading={content.contact.subheading}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-8 rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 sm:p-8 lg:col-span-5"
        >
          <div className="space-y-6">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] text-zinc-400 uppercase">
                Direct Email
              </span>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3">
                <a
                  href={`mailto:${content.contact.email}`}
                  className="font-heading text-sm font-medium text-white transition hover:text-indigo-300 sm:text-base"
                >
                  {content.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      {content.contact.copiedEmailLabel}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {content.contact.copyEmailLabel}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm text-zinc-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-zinc-500" />
                <span>{content.contact.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-zinc-500" />
                <span>{content.contact.responseTime}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <span className="font-mono text-xs tracking-[0.18em] text-zinc-500 uppercase">
              Links
            </span>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {content.contact.socials.map((social) => {
                const Icon = socialIconMap[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-xs transition hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-2 text-zinc-200">
                      <Icon className="h-4 w-4 text-zinc-400 transition group-hover:text-white" />
                      {social.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition group-hover:text-white" />
                  </a>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 sm:p-8 lg:col-span-7"
        >
          {submitted ? (
            <div className="flex h-full min-h-[300px] flex-col items-start justify-center">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-white">
                {content.contact.form.successTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                {content.contact.form.successMessage}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                {content.contact.form.resetLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    {content.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={content.contact.form.namePlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    {content.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={content.contact.form.emailPlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {content.contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={content.contact.form.messagePlaceholder}
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white"
              >
                {content.contact.form.submitLabel}
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
