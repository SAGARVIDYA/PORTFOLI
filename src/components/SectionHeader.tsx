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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignment}`}
    >
      <span className="inline-block font-mono text-[11px] font-medium tracking-[0.24em] text-[#d4a23f] uppercase">
        {eyebrow}
      </span>
      <h2 className="font-serif-display mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3.5 text-sm leading-relaxed text-[#cbbab5] sm:text-base">
          {subheading}
        </p>
      )}
    </motion.div>
  )
}
