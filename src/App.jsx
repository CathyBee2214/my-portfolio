import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Timeline from './sections/Timeline'
import CaseStudies from './sections/CaseStudies'
import Ideas from './sections/Ideas'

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
      </main>
    </>
  )
}

export default App
