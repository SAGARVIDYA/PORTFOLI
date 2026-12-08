import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-16 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#f3d57a] via-[#ea6b52] to-[#e11d48] shadow-[0_0_16px_rgba(243,213,122,0.85)]"
    />
  )
}
