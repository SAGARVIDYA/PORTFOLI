import { ArrowUp } from 'lucide-react'
import { content } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05050a]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-slate-400 sm:flex-row lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="text-slate-300">{content.footer.copyright}</span>
          <span className="text-slate-500">{content.footer.tagline}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
        >
          {content.footer.backToTopLabel}
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
