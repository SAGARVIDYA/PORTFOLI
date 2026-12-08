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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#0b0c15]/85 p-6 backdrop-blur-md sm:p-8 lg:col-span-5"
        >
          <div className="space-y-6">
            <div>
              <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                Direct Email
              </span>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <a
                  href={`mailto:${content.contact.email}`}
                  className="font-heading text-base font-medium text-white transition hover:text-cyan-300"
                >
                  {content.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20"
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
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-violet-400" />
                <span>{content.contact.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-cyan-400" />
                <span>{content.contact.responseTime}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <span className="font-mono text-xs tracking-widest text-slate-400 uppercase">
              Elsewhere
            </span>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {content.contact.socials.map((social) => {
                const Icon = socialIconMap[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs transition hover:border-violet-400/40 hover:bg-violet-500/10"
                  >
                    <span className="flex items-center gap-2 text-slate-200">
                      <Icon className="h-4 w-4 text-cyan-300" />
                      {social.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-violet-300" />
                  </a>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-[#0b0c15]/85 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
        >
          {submitted ? (
            <div className="flex h-full min-h-[300px] flex-col items-start justify-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-white">
                {content.contact.form.successTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                {content.contact.form.successMessage}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium text-white transition hover:border-cyan-400/50 hover:text-cyan-200"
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
                    className="block text-xs font-medium text-slate-300"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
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
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <button
                type="submit"
                className="glow-violet inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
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
