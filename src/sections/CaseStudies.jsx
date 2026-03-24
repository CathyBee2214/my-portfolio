import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './CaseStudies.css'

const CASE_STUDIES = [
  {
    id: 1,
    tags: 'Power Platform · Operations · 0-to-1',
    name: 'Enterprise Initiative Tracker',
    subtitle: 'AmEx · Internal Platform · 2024',
    problem: 'Enterprise initiatives were scattered and untracked across 20+ business units. Leadership had no real-time visibility into delivery risk — decisions were made on gut feel and stale status reports.',
    solution: 'Architected a dual-platform operations system on Power Platform. Centralized intake with automated risk scoring (impact × likelihood of failure). Role-based access, real-time monitoring dashboards, and stakeholder collaboration tools embedded in the workflow.',
    impact: '400+ concurrent initiatives managed with 93% milestone success rate. 500+ daily active users across 20 business units. Leadership now has real-time portfolio visibility for the first time.',
  },
  {
    id: 2,
    tags: 'Power Platform · Feedback Systems · Product Ops',
    name: 'Product Feedback & Monitoring Hub',
    subtitle: 'AmEx · Internal Platform · 2023',
    problem: 'No structured mechanism for product teams to collect user feedback or track adoption metrics across the portfolio. Product decisions were based on anecdote, not data.',
    solution: 'Built an integrated feedback loop and monitoring system embedded into the operations platform. Automated user feedback collection, synthesized signals into actionable reports, and gave PMs a single pane of glass for product health.',
    impact: 'Enabled data-driven product decisions for 500+ users. Feedback loop reduced decision lag from weeks to days. PM team now runs weekly product health reviews using the hub.',
  },
]

export default function CaseStudies() {
  const [expanded, setExpanded] = useState(null)
  const headerRef = useScrollReveal()

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="case-studies" aria-label="what I've built">
      <div className="section-container case-studies">
        <div className="case-studies__header reveal" ref={headerRef}>
          <p className="case-studies__label">What I've Built</p>
          <h2 className="case-studies__heading">Products that shipped.</h2>
        </div>

        <div className="case-studies__grid">
          {CASE_STUDIES.map((cs, i) => (
            <CaseStudyCard
              key={cs.id}
              cs={cs}
              isExpanded={expanded === cs.id}
              onToggle={() => toggle(cs.id)}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudyCard({ cs, isExpanded, onToggle, delay }) {
  const ref = useScrollReveal()

  return (
    <article
      className={`case-study__card reveal${isExpanded ? ' expanded' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      data-cursor="interactive"
      data-cursor-label={isExpanded ? 'close' : 'explore'}
    >
      <div
        className="case-study__card-top"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
        aria-expanded={isExpanded}
        aria-label={`${cs.tags}: ${cs.name} — click to ${isExpanded ? 'collapse' : 'expand'}`}
      >
        <span className="case-study__tag">{cs.tags}</span>
        <h3 className="case-study__title">{cs.name}</h3>
        <p className="case-study__hook">{cs.subtitle}</p>
      </div>

      <div className="case-study__breakdown">
        <div className="case-study__breakdown-inner">
          {[
            { label: 'Problem', text: cs.problem },
            { label: 'Solution', text: cs.solution },
            { label: 'Impact', text: cs.impact },
          ].map(({ label, text }) => (
            <div key={label} className="case-study__step">
              <span className="case-study__step-label">{label}</span>
              <p className="case-study__step-text">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="case-study__toggle"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
        aria-expanded={isExpanded}
        aria-label={isExpanded ? 'Collapse case study' : 'Read breakdown'}
      >
        {isExpanded ? 'Collapse ↑' : 'Read breakdown ↓'}
      </div>
    </article>
  )
}
