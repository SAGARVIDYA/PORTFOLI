import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { content } from '../data/content'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060714]/70 backdrop-blur-2xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 font-heading text-base font-bold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-violet-500 to-rose-500 p-[1.5px] shadow-[0_0_24px_-4px_rgba(168,85,247,0.75)] transition group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#080b1a] font-mono text-xs font-bold text-white">
              {content.meta.brandMark}
            </span>
          </span>
          <span className="text-slate-100 transition group-hover:text-sky-300">
            {content.meta.brandName}
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 md:flex">
          {content.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={content.navigation.ctaHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_28px_-6px_rgba(168,85,247,0.8)] transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {content.navigation.ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white transition hover:border-sky-400/50 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#080a1c]/95 px-5 md:hidden"
          >
            <div className="flex flex-col gap-2 py-4">
              {content.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-sky-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={content.navigation.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white"
              >
                {content.navigation.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
