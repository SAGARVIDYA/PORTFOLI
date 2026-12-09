import { MotionConfig, motion } from 'framer-motion'
import { useCallback, useEffect, useState, type PointerEvent } from 'react'
import { AmbientBackground } from './components/AmbientBackground'
import { AskAIDrawer } from './components/AskAIDrawer'
import { MagicCursor } from './components/MagicCursor'
import { Navbar } from './components/Navbar'
import { PageLoader } from './components/PageLoader'
import { ScrollProgressBeam } from './components/ScrollProgressBeam'
import { VoicePopup } from './components/VoicePopup'
import { content } from './data/content'
import { useLenis } from './hooks/useLenis'
import { AboutSection } from './sections/AboutSection'
import { CertificatesSection } from './sections/CertificatesSection'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { Footer } from './sections/Footer'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'

export function App() {
  useLenis()
  const [isLoaded, setIsLoaded] = useState(false)

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    document.title = content.meta.title
  }, [])

  // Live holographic cursor tracking for all .glow-card elements without extra React renders
  const handleGlobalCardSpotlight = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === 'touch') {
        return
      }
      const target = (event.target as HTMLElement | null)?.closest(
        '.glow-card',
      ) as HTMLElement | null
      if (!target) {
        return
      }
      const rect = target.getBoundingClientRect()
      target.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      target.style.setProperty('--my', `${event.clientY - rect.top}px`)
    },
    [],
  )

  const handleGlobalTap = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const tappedCard = (event.target as HTMLElement | null)?.closest(
      '.card-touch-crimson',
    ) as HTMLElement | null

    document
      .querySelectorAll('.card-touch-crimson[data-touched="true"]')
      .forEach((el) => {
        if (el !== tappedCard) {
          el.removeAttribute('data-touched')
        }
      })

    if (tappedCard && event.pointerType === 'touch') {
      const nextState =
        tappedCard.getAttribute('data-touched') === 'true' ? 'false' : 'true'
      if (nextState === 'true') {
        tappedCard.setAttribute('data-touched', 'true')
      } else {
        tappedCard.removeAttribute('data-touched')
      }
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div
        onPointerMove={handleGlobalCardSpotlight}
        onPointerDown={handleGlobalTap}
        className="relative min-h-screen overflow-x-clip text-[#f5ece6]"
      >
        <PageLoader onComplete={handleLoadComplete} />
        <MagicCursor />
        <AmbientBackground />
        <Navbar />
        <ScrollProgressBeam />
        <motion.main
          initial={false}
          animate={{ opacity: isLoaded ? 1 : 0.94, y: isLoaded ? 0 : 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <CertificatesSection />
          <ContactSection />
        </motion.main>
        <Footer />
        <AskAIDrawer />
        <VoicePopup />
      </div>
    </MotionConfig>
  )
}

export default App
