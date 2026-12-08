import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { content } from '../data/content'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#d4a23f]/15 bg-[#0a0406]/80 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
        >
          <a
            href="#top"
            aria-label={content.meta.brandName}
            className="font-serif-display text-2xl font-extrabold tracking-tight text-[#f3d57a] transition hover:text-white"
          >
            {content.meta.brandMark}
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {content.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-wide text-[#d4c3be] transition hover:text-[#f3d57a]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={content.navigation.ctaHref}
              className="btn-gold inline-flex items-center justify-center rounded-full px-5 py-2 text-xs font-bold transition"
            >
              {content.navigation.ctaLabel}
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4a23f]/40 bg-[#14060a] text-[#f3d57a] transition hover:border-[#f3d57a] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#d4a23f]/20 bg-[#110509]/95 px-5 md:hidden"
            >
              <div className="flex flex-col gap-2 py-4">
                {content.navigation.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#e9dad4] transition hover:bg-[#d4a23f]/10 hover:text-[#f3d57a]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={content.navigation.ctaHref}
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold mt-2 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-bold"
                >
                  {content.navigation.ctaLabel}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile floating bottom navigation pill (matches mobile mockup!) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-5 bottom-4 z-40 mx-auto flex max-w-sm items-center justify-around rounded-full border border-[#d4a23f]/40 bg-[#120509]/90 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl md:hidden"
      >
        <a
          href="#top"
          className="text-xs font-semibold text-[#f3d57a] transition hover:text-white"
        >
          Home
        </a>
        <a
          href="#projects"
          className="text-xs font-medium text-[#d4c3be] transition hover:text-[#f3d57a]"
        >
          Projects
        </a>
        <a
          href="#skills"
          className="text-xs font-medium text-[#d4c3be] transition hover:text-[#f3d57a]"
        >
          Skills
        </a>
        <a
          href="#contact"
          className="text-xs font-medium text-[#d4c3be] transition hover:text-[#f3d57a]"
        >
          Contact
        </a>
      </nav>
    </>
  )
}
