import { useState } from 'react'
import './Demo.css'

const FEEDBACK_ITEMS = [
  { id: 1, text: '"I can never find where to change my settings."', type: 'navigation' },
  { id: 2, text: '"I wish I could export my data to CSV."', type: 'export' },
  { id: 3, text: '"The onboarding flow is confusing."', type: 'onboarding' },
  { id: 4, text: '"Why does it log me out every time?"', type: 'session' },
]

const CATEGORIES = ['Bug', 'Feature Request', 'UX Friction', 'Skip']

export default function IdeaDemo2() {
  const [current, setCurrent] = useState(0)
  const [tagged, setTagged] = useState({})

  const item = FEEDBACK_ITEMS[current]
  const isDone = current >= FEEDBACK_ITEMS.length

  const tag = (category) => {
    setTagged((prev) => ({ ...prev, [item.id]: category }))
    setCurrent((c) => c + 1)
  }

  if (isDone) {
    const counts = Object.values(tagged).reduce((acc, cat) => {
      acc[cat] = (acc[cat] || 0) + 1
      return acc
    }, {})
    return (
      <div className="demo" data-cursor="demo">
        <p className="demo__title">Feedback Triage</p>
        <div className="demo__output">
          <strong>Triage complete.</strong><br />
          {Object.entries(counts).map(([cat, n]) => (
            <span key={cat} style={{ marginRight: '1rem' }}>{cat}: {n}</span>
          ))}
        </div>
        <button className="demo__btn demo__btn--secondary" onClick={() => { setCurrent(0); setTagged({}) }}>
          Reset
        </button>
      </div>
    )
  }

  return (
    <div className="demo" data-cursor="demo">
      <p className="demo__title">Feedback Triage</p>
      <div className="demo__step-indicator">
        {FEEDBACK_ITEMS.map((_, i) => (
          <div key={i} className={`demo__step-dot${i < current ? ' active' : ''}`} />
        ))}
      </div>
      <div className="demo__output">{item.text}</div>
      <div className="demo__row">
        {CATEGORIES.map((cat) => (
          <button key={cat} className="demo__btn demo__btn--secondary" onClick={() => tag(cat)}>
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
