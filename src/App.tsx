import { MotionConfig, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { AmbientBackground } from './components/AmbientBackground'
import { Navbar } from './components/Navbar'
import { PageLoader } from './components/PageLoader'
import { content } from './data/content'
import { useLenis } from './hooks/useLenis'
import { AboutSection } from './sections/AboutSection'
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-slate-200">
        <PageLoader onComplete={handleLoadComplete} />
        <AmbientBackground />
        <Navbar />
        <motion.main
          initial={false}
          animate={{ opacity: isLoaded ? 1 : 0.92, y: isLoaded ? 0 : 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
