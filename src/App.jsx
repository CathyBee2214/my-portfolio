import './index.css'
import Cursor from './components/Cursor'

function App() {
  return (
    <>
      <Cursor />
      <div className="app">
        <p style={{ padding: '2rem', fontFamily: 'var(--font-heading)' }}>
          Portfolio — cursor active
        </p>
      </div>
    </>
  )
}

export default App
