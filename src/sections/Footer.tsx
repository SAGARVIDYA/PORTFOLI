import { ArrowUp } from 'lucide-react'
import { content } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-[#d4a23f]/15 bg-[#0a0406] pb-20 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-[#a8948e] sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-medium text-[#e9dad4]">
            {content.footer.copyright}
          </span>
          <span>{content.footer.tagline}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a23f]/35 bg-[#14060a] px-4 py-2 text-xs font-medium text-[#f3d57a] transition hover:border-[#f3d57a] hover:text-white"
        >
          {content.footer.backToTopLabel}
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
