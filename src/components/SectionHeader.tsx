import { motion } from 'framer-motion'

interface SectionHeaderProps {
  eyebrow: string
  heading: string
  subheading?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = 'left',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignment}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.18em] text-sky-300 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-rose-400" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
          {subheading}
        </p>
      )}
    </motion.div>
  )
}
