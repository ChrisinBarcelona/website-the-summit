import { useScrollProgress } from './hooks/useScrollProgress'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'
import { Suspense, lazy } from 'react'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { NarrativeSection } from './components/NarrativeSection'
import { Curriculum } from './components/Curriculum'
import { Schedule } from './components/Schedule'
import { Workshops } from './components/Workshops'
import { PortfolioTeaser } from './components/PortfolioTeaser'
import { Footer } from './components/Footer'
import { Loading } from './components/Loading'
import { home } from './content'
import { NARRATIVE_SECTIONS } from './data/sections'

const World = lazy(() => import('./webgl/World'))

function App() {
  const progress = useScrollProgress()
  const reducedMotion = useReducedMotion()
  useLenis()

  const heroSection = home.sections.find((s) => s.id === 'hero')
  const narrativeSections = NARRATIVE_SECTIONS.map((meta) => ({
    ...meta,
    content: home.sections.find((s) => s.id === meta.id) || { title: meta.id, body: '' },
  })).filter((s) => s.id !== 'hero')

  return (
    <div className="relative min-h-screen bg-cave text-summit">
      <Suspense fallback={<Loading />}>
        <World progress={progress} reducedMotion={reducedMotion} />
      </Suspense>

      <div className="relative z-10">
        <Navigation />

        <main>
          <Hero content={heroSection} />

          {narrativeSections.map((section) => (
            <NarrativeSection key={section.id} section={section} />
          ))}

          <section id="start" className="min-h-screen flex items-center justify-center px-6 py-32">
            <div className="max-w-2xl text-center">
              <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-8">Shall we start?</h2>
              <div className="grid gap-4">
                <a href="#contact" className="px-6 py-4 rounded-lg bg-clarity/10 border border-clarity/30 hover:bg-clarity/20 transition-colors">
                  Enroll in Bootcamp — Barcelona Code School UX Design with AI
                </a>
                <a href="#curriculum" className="px-6 py-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  Explore Curriculum — Learn more about the program
                </a>
                <a href="#contact" className="px-6 py-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  Hire Me — Available for Freelance UX Design Work
                </a>
                <a href="#portfolio" className="px-6 py-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  View Design Portfolio — Coming Soon
                </a>
                <a href="#contact" className="px-6 py-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  Book a Sprint — Organisational Design Sprint Facilitation
                </a>
              </div>
            </div>
          </section>

          <Curriculum />
          <Schedule />
          <Workshops />
          <PortfolioTeaser />
          <Footer />
        </main>
      </div>
    </div>
  )
}

export default App
