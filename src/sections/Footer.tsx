import { ArrowUp } from 'lucide-react'
import { content } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060714]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-medium text-slate-200">
            {content.footer.copyright}
          </span>
          <span>{content.footer.tagline}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-sky-400/50 hover:bg-white/[0.08]"
        >
          {content.footer.backToTopLabel}
          <ArrowUp className="h-3.5 w-3.5 text-sky-300" />
        </a>
      </div>
    </footer>
  )
}
