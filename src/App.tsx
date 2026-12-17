import { useSmoothScroll } from './lib/smoothScroll'
import { useZoomScroll } from './lib/useZoomScroll'
import { Background } from './components/Background'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { StackMarquee } from './components/StackMarquee'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Certificates } from './components/Certificates'
import { Journey } from './components/Journey'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  useSmoothScroll()
  useZoomScroll()

  return (
    <div className="relative min-h-svh">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Lewati ke konten
      </a>

      <Background />
      <Nav />

      <div className="relative z-10">
        <main id="konten" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <StackMarquee />
          <About />
          <Projects />
          <Skills />
          <Certificates />
          <Journey />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  )
}
