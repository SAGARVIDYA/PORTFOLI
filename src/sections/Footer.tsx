import { ArrowUp } from 'lucide-react'
import { content } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="text-zinc-300">{content.footer.copyright}</span>
          <span>{content.footer.tagline}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
        >
          {content.footer.backToTopLabel}
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
