import { useState } from 'react'
import './Demo.css'

const OPTIONS = [
  { label: 'Reduces friction', value: 'friction' },
  { label: 'High user demand', value: 'demand' },
  { label: 'Low effort to build', value: 'effort' },
  { label: 'Revenue impact', value: 'revenue' },
  { label: 'Improves retention', value: 'retention' },
]

export default function IdeaDemo1() {
  const [selected, setSelected] = useState([])

  const toggle = (val) =>
    setSelected((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    )

  const priority =
    selected.length === 0
      ? null
      : selected.length >= 3
      ? 'Ship it. Strong signal across multiple vectors.'
      : selected.length === 2
      ? 'Worth exploring. Validate with users first.'
      : 'Backlog it. Single-factor bets need more evidence.'

  return (
    <div className="demo" data-cursor="demo">
      <p className="demo__title">Feature Prioritization</p>
      <p className="demo__description">
        Select signals that apply to a feature you're evaluating:
      </p>
      <div className="demo__row">
        {OPTIONS.map((opt) => (
          <span
            key={opt.value}
            className={`demo__tag${selected.includes(opt.value) ? ' active' : ''}`}
            onClick={() => toggle(opt.value)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggle(opt.value)}
          >
            {opt.label}
          </span>
        ))}
      </div>
      {priority && (
        <div className="demo__output">
          <strong>PM Verdict:</strong> {priority}
        </div>
      )}
    </div>
  )
}
