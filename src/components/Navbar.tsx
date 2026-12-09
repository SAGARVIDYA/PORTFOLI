import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { content } from '../data/content'
import { scrollToSection } from '../hooks/useLenis'

const bottomQuickLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const

const drawerLinks = [
  { label: 'Home', href: '#top' },
  ...content.navigation.links,
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#top')

  useEffect(() => {
    const sectionIds = ['top', ...content.navigation.links.map((l) => l.href.replace('#', ''))]

    const updateActive = () => {
      const scrollMarker = window.scrollY + 140
      let current = '#top'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (scrollMarker >= top) {
          current = `#${id}`
        }
      }

      setActiveHref(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setMobileOpen(false)
    setActiveHref(href)
    window.requestAnimationFrame(() => {
      scrollToSection(href)
    })
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#d4a23f]/15 bg-[#0a0406]/80 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
        >
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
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
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs font-medium tracking-wide transition hover:text-[#f3d57a] ${
                  activeHref === link.href ? 'text-[#f3d57a]' : 'text-[#d4c3be]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={content.navigation.ctaHref}
              onClick={(e) => handleNavClick(e, content.navigation.ctaHref)}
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
      </header>

      {/* Fixed mobile slide-over side drawer (outside sticky header flow so closing never shifts scroll!) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#070204]/75 backdrop-blur-sm"
            />

            <motion.aside
              aria-label="Mobile sections drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="absolute inset-y-0 right-0 flex w-72 max-w-[82vw] flex-col justify-between border-l border-[#d4a23f]/25 bg-[#110509]/95 px-5 pt-5 pb-8 shadow-[-18px_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[#d4a23f]/15 pb-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#d4a23f] uppercase">
                    Sections
                  </span>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4a23f]/40 bg-[#1a080e] text-[#f3d57a] transition hover:border-[#f3d57a]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5">
                  {drawerLinks.map((link) => {
                    const isActive = activeHref === link.href
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                          isActive
                            ? 'border border-[#d4a23f]/40 bg-[#d4a23f]/15 text-[#f3d57a]'
                            : 'text-[#e9dad4] hover:bg-[#d4a23f]/10 hover:text-[#f3d57a]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    )
                  })}
                </div>
              </div>

              <a
                href={content.navigation.ctaHref}
                onClick={(e) => handleNavClick(e, content.navigation.ctaHref)}
                className="btn-gold inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-bold"
              >
                {content.navigation.ctaLabel}
              </a>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile floating bottom navigation pill */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-5 bottom-4 z-40 mx-auto flex max-w-sm items-center justify-around rounded-full border border-[#d4a23f]/40 bg-[#120509]/90 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl md:hidden"
      >
        {bottomQuickLinks.map((item) => {
          const isActive =
            activeHref === item.href ||
            (item.href === '#top' && activeHref === '#about')
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-xs transition ${
                isActive
                  ? 'font-semibold text-[#f3d57a] hover:text-white'
                  : 'font-medium text-[#d4c3be] hover:text-[#f3d57a]'
              }`}
            >
              {item.label}
            </a>
          )
        })}
      </nav>
    </>
  )
}
