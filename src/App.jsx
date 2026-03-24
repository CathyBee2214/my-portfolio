import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Timeline from './sections/Timeline'
import CaseStudies from './sections/CaseStudies'
import Ideas from './sections/Ideas'
import Leadership from './sections/Leadership'
import Philosophy from './sections/Philosophy'
import Skills from './sections/Skills'
import BeyondWork from './sections/BeyondWork'
import Contact from './sections/Contact'

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Timeline />
        <CaseStudies />
        <Ideas />
        <Leadership />
        <Philosophy />
        <Skills />
        <BeyondWork />
        <Contact />
      </main>
    </>
  )
}

export default App
