import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Timeline.css'

const ROLES = [
  {
    id: 1,
    role: 'Product & Program Operations Manager',
    company: 'American Express',
    dates: '2023 – Present',
    summary: 'Architect dual-system product operations platform used by 500+ users across 20 business units.',
    bullets: [
      'Architect dual-system product operations platform using Power Platform — real-time monitoring, user feedback, and stakeholder collaboration for 500+ users across 20 business units.',
      'Own operational framework for 400+ concurrent strategic initiatives spanning new products, real estate, technology, and compliance; achieved 93% milestone success rate.',
      'Lead cross-functional intake mechanism for enterprise initiatives with automated risk scoring (impact × likelihood of failure) to provide leadership instant portfolio visibility.',
      'Drive without authority across business, design, tech, risk, and compliance stakeholders to align on delivery strategy and unblock execution.',
    ],
  },
  {
    id: 2,
    role: 'Senior Associate, Data & Analytics',
    company: 'KPMG',
    dates: '2022 – 2023',
    summary: 'Designed Power BI dashboards and automated reporting workflows for financial services clients.',
    bullets: [
      'Designed Power BI dashboards and automated reporting workflows, improving operational efficiency 30%.',
      'Introduced data visualization techniques enabling stakeholders to interpret complex financial data for risk assessment and scoping.',
      'Partnered with engagement leads to translate analytical findings into strategic recommendations for financial services clients.',
    ],
  },
  {
    id: 3,
    role: 'Associate, Advisory',
    company: 'KPMG',
    dates: '2021 – 2022',
    summary: 'Conducted operational audits across financial services, insurance, and fintech clients.',
    bullets: [
      'Conducted operational audits across financial services, insurance, and fintech clients — identifying control gaps and recommending remediation.',
      'Built process documentation and workflow maps that reduced onboarding time for new team members by 25%.',
      'Supported internal control testing and risk assessment for clients with $1B+ in assets under management.',
    ],
  },
  {
    id: 4,
    role: 'Audit Associate',
    company: 'KPMG',
    dates: '2020 – 2021',
    summary: 'Executed financial statement audits for public and private clients in banking and fintech.',
    bullets: [
      'Executed financial statement audits for public and private clients in banking, asset management, and fintech.',
      'Coordinated cross-functional audit teams and client documentation across 8+ concurrent engagements.',
      'Identified material weaknesses and communicated findings to senior management and audit committees.',
    ],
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
        <ul className="timeline__bullets">
          {item.bullets.map((bullet, i) => (
            <li key={i} className="timeline__bullet">{bullet}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
