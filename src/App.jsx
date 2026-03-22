import './index.css'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <div style={{ height: '200vh', padding: '4rem', opacity: 0.3 }}>
          More sections coming...
        </div>
      </main>
    </>
  )
}

export default App
