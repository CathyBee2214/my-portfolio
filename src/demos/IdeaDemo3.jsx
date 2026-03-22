import { useState } from 'react'
import './Demo.css'

const WHO = ['a new user', 'a power user', 'a team admin', 'a mobile user']
const WANT = ['find my data quickly', 'export reports', 'manage permissions', 'stay notified']
const WHY = ['save time', 'share with stakeholders', 'control my team', 'not miss updates']

export default function IdeaDemo3() {
  const [who, setWho] = useState('')
  const [want, setWant] = useState('')
  const [why, setWhy] = useState('')

  const story = who && want && why
    ? `As ${who}, I want to ${want}, so that I can ${why}.`
    : null

  const Select = ({ label, value, onChange, options }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-green)' }}>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="demo__input"
        style={{ padding: '0.5rem' }}
      >
        <option value="">Choose...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )

  return (
    <div className="demo" data-cursor="demo">
      <p className="demo__title">User Story Builder</p>
      <p className="demo__description">Build a user story from its components:</p>
      <Select label="As..." value={who} onChange={setWho} options={WHO} />
      <Select label="I want to..." value={want} onChange={setWant} options={WANT} />
      <Select label="So that I can..." value={why} onChange={setWhy} options={WHY} />
      {story && (
        <div className="demo__output">
          <strong>User Story:</strong><br />{story}
        </div>
      )}
    </div>
  )
}
