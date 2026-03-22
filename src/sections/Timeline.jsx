import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Timeline.css'

const ROLES = [
  {
    id: 1,
    role: 'Senior Product Manager',
    company: 'Company Name',
    dates: '2022 — Present',
    summary: 'Led 0-to-1 development of a core product. Drove significant improvements in user activation and retention.',
    detail: 'Replace with your full description: what you built, how you led, what outcomes you drove. Be specific — metrics, team size, scope, key decisions made.',
  },
  {
    id: 2,
    role: 'Product Manager',
    company: 'Company Name',
    dates: '2020 — 2022',
    summary: 'Owned the core feature roadmap. Launched multiple features serving hundreds of thousands of users.',
    detail: 'Replace with your full description.',
  },
  {
    id: 3,
    role: 'Associate Product Manager',
    company: 'Company Name',
    dates: '2018 — 2020',
    summary: 'Began PM career building consumer products. Learned to lead without authority and drive through influence.',
    detail: 'Replace with your full description.',
  },
]

export default function Timeline() {
  const [expanded, setExpanded] = useState(null)
  const headerRef = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="timeline" aria-label="experience">
      <div className="section-container timeline">
        <div className="timeline__header reveal" ref={headerRef}>
          <p className="timeline__label">Experience</p>
          <h2 className="timeline__heading">Where I've built things.</h2>
        </div>

        <div className="timeline__list">
          {ROLES.map((item, i) => (
            <TimelineCard
              key={item.id}
              item={item}
              isExpanded={expanded === item.id}
              onToggle={() => toggle(item.id)}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ item, isExpanded, onToggle, delay }) {
  const ref = useScrollReveal()

  return (
    <article
      className="timeline__card reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={onToggle}
      data-cursor="interactive"
      data-cursor-label={isExpanded ? 'close' : 'read'}
      role="button"
      aria-expanded={isExpanded}
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
    >
      <div className="timeline__card-header">
        <div>
          <p className="timeline__role">{item.role}</p>
          <p className="timeline__company">{item.company}</p>
        </div>
        <span className="timeline__dates">{item.dates}</span>
      </div>
      <p className="timeline__summary">{item.summary}</p>
      <p className="timeline__expand-hint">{isExpanded ? 'Collapse ↑' : 'Read more ↓'}</p>
      <div className="timeline__detail">
        <p className="timeline__detail-text">{item.detail}</p>
      </div>
    </article>
  )
}
