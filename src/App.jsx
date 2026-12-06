import { AnimatePresence } from 'framer-motion'
import { profile, roles } from './data.js'
import Cursor from './components/effects/Cursor.jsx'
import Intro from './components/effects/Intro.jsx'
import { Header, Rail, Footer, SkipLink } from './components/layout'
import { Hero, RoleStrip, About, Experience, Projects, SkillMap, FitFinder, Contact } from './sections'
import { useIntro } from './hooks/useIntro.js'
import { useDocumentTitle } from './hooks/useDocumentTitle.js'

export default function App() {
  useDocumentTitle(`${profile.name} · ${profile.role}`)
  const { introDone, finishIntro } = useIntro()

  return (
    <>
      <SkipLink />
      <Cursor />
      <AnimatePresence>{!introDone && <Intro onDone={finishIntro} />}</AnimatePresence>
      <Header />
      <Rail />
      <main>
        <Hero ready={introDone} />
        <RoleStrip items={roles} />
        <About />
        <Experience />
        <Projects />
        <SkillMap />
        <FitFinder />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
